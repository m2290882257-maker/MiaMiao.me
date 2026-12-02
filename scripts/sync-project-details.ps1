param([switch]$Force)

$ErrorActionPreference = "Stop"
Set-StrictMode -Version Latest

Add-Type -AssemblyName System.Drawing

$projectRoot = Split-Path -Parent $PSScriptRoot
$sourceRoot = Join-Path $projectRoot "docs\Mainproject"
$publicRoot = Join-Path $projectRoot "public\project-details"
$manifestPath = Join-Path $projectRoot "content\project-media.generated.json"
$previousOriginalNameBySrc = @{}
if (Test-Path -LiteralPath $manifestPath) {
  $previousManifest = Get-Content -LiteralPath $manifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
  foreach ($project in $previousManifest.projects) {
    foreach ($item in $project.media) {
      $previousOriginalNameBySrc[[string]$item.src] = [string]$item.originalName
    }
  }
}
$maxImageEdge = 2200
$jpegQuality = 84L
$excludedMediaPatternsByProject = @{
  "06_SURBABEL" = @("6.*.png")
}
$heroMediaPatternsByProject = @{
  "02_Canalways" = @("Canalways.jpg")
}

New-Item -ItemType Directory -Force -Path $publicRoot | Out-Null

function Get-FrontmatterValue {
  param(
    [string]$Content,
    [string]$Key
  )

  $pattern = '(?m)^{0}:\s*(?:"([^"]*)"|''([^'']*)''|([^\r\n]+))\s*$' -f [regex]::Escape($Key)
  $match = [regex]::Match($Content, $pattern)
  if (-not $match.Success) { return "" }
  foreach ($index in 1..3) {
    if ($match.Groups[$index].Success) {
      return $match.Groups[$index].Value.Trim()
    }
  }
  return ""
}

function Get-NaturalSortKey {
  param([string]$Value)
  return [regex]::Replace($Value.ToLowerInvariant(), "\d+", {
    param($match)
    $match.Value.PadLeft(12, "0")
  })
}

function Save-OptimizedJpeg {
  param(
    [string]$Source,
    [string]$Destination,
    [string]$SourceName,
    [string]$PreviousSourceName
  )

  $sourceFile = Get-Item -LiteralPath $Source
  $destinationFile = Get-Item -LiteralPath $Destination -ErrorAction SilentlyContinue
  if (
    -not $Force -and
    $destinationFile -and
    $PreviousSourceName -eq $SourceName -and
    $destinationFile.LastWriteTimeUtc -ge $sourceFile.LastWriteTimeUtc
  ) {
    $probe = [System.Drawing.Image]::FromFile($Source)
    try {
      return @{ width = $probe.Width; height = $probe.Height }
    } finally {
      $probe.Dispose()
    }
  }

  $image = [System.Drawing.Image]::FromFile($Source)
  try {
    $scale = [Math]::Min(1.0, $maxImageEdge / [double][Math]::Max($image.Width, $image.Height))
    $width = [Math]::Max(1, [int][Math]::Round($image.Width * $scale))
    $height = [Math]::Max(1, [int][Math]::Round($image.Height * $scale))
    $bitmap = New-Object System.Drawing.Bitmap($width, $height, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    try {
      $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
      try {
        $graphics.Clear([System.Drawing.Color]::White)
        $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
        $graphics.DrawImage($image, 0, 0, $width, $height)
      } finally {
        $graphics.Dispose()
      }

      $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
        Where-Object { $_.MimeType -eq "image/jpeg" } |
        Select-Object -First 1
      $qualityEncoder = [System.Drawing.Imaging.Encoder]::Quality
      $encoderParameters = New-Object System.Drawing.Imaging.EncoderParameters(1)
      try {
        $encoderParameters.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter($qualityEncoder, $jpegQuality)
        $bitmap.Save($Destination, $codec, $encoderParameters)
      } finally {
        $encoderParameters.Dispose()
      }
    } finally {
      $bitmap.Dispose()
    }

    return @{ width = $image.Width; height = $image.Height }
  } finally {
    $image.Dispose()
  }
}

$projects = @()
$folders = Get-ChildItem -LiteralPath $sourceRoot -Directory | Sort-Object Name

foreach ($folder in $folders) {
  if ($folder.Name -notmatch "^(\d{2})_") { continue }

  $number = [int]$Matches[1]
  $markdownPath = Join-Path $sourceRoot "$($folder.Name).md"
  if (-not (Test-Path -LiteralPath $markdownPath)) {
    throw "Missing Markdown source for $($folder.Name)"
  }

  $markdown = Get-Content -LiteralPath $markdownPath -Raw -Encoding UTF8
  $displayTitle = Get-FrontmatterValue -Content $markdown -Key "website_display_title"
  $projectName = Get-FrontmatterValue -Content $markdown -Key "project_name"
  if (-not $displayTitle) { $displayTitle = $projectName }

  $destinationFolder = Join-Path $publicRoot $Matches[1]
  New-Item -ItemType Directory -Force -Path $destinationFolder | Out-Null
  $excludedPatterns = if ($excludedMediaPatternsByProject.ContainsKey($folder.Name)) {
    @($excludedMediaPatternsByProject[$folder.Name])
  } else {
    @()
  }

  $sortedMedia = @(
    foreach ($candidate in Get-ChildItem -LiteralPath $folder.FullName -File) {
      if ($candidate.Extension.ToLowerInvariant() -notin @(".mp4", ".jpg", ".jpeg", ".png", ".webp")) { continue }
      $isExcluded = $false
      foreach ($pattern in $excludedPatterns) {
        if ($candidate.Name -like $pattern) {
          $isExcluded = $true
          break
        }
      }
      if ($isExcluded) { continue }
      $candidate
    }
  ) | Sort-Object @{ Expression = { if ($_.Extension -ieq ".mp4") { 0 } else { 1 } } }, @{ Expression = { Get-NaturalSortKey $_.Name } }

  $heroPatterns = if ($heroMediaPatternsByProject.ContainsKey($folder.Name)) {
    @($heroMediaPatternsByProject[$folder.Name])
  } else {
    @()
  }
  $sourceMedia = @()
  $addedMedia = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
  foreach ($pattern in $heroPatterns) {
    foreach ($candidate in $sortedMedia) {
      if ($candidate.Name -like $pattern -and $addedMedia.Add($candidate.FullName)) {
        $sourceMedia += $candidate
      }
    }
  }
  foreach ($candidate in $sortedMedia) {
    if ($addedMedia.Add($candidate.FullName)) {
      $sourceMedia += $candidate
    }
  }

  $media = @()
  $generatedNames = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
  $sequence = 0
  foreach ($source in $sourceMedia) {
    $sequence += 1
    $prefix = $sequence.ToString("00")
    $isVideo = $source.Extension -ieq ".mp4"
    $destinationName = if ($isVideo) { "$prefix.mp4" } else { "$prefix.jpg" }
    $destinationPath = Join-Path $destinationFolder $destinationName
    $publicMediaPath = "/project-details/$($Matches[1])/$destinationName"
    $previousSourceName = if ($previousOriginalNameBySrc.ContainsKey($publicMediaPath)) {
      $previousOriginalNameBySrc[$publicMediaPath]
    } else {
      ""
    }
    [void]$generatedNames.Add($destinationName)
    $width = 0
    $height = 0

    if ($isVideo) {
      $destinationFile = Get-Item -LiteralPath $destinationPath -ErrorAction SilentlyContinue
      if (-not $destinationFile -or $destinationFile.Length -ne $source.Length -or $destinationFile.LastWriteTimeUtc -lt $source.LastWriteTimeUtc) {
        Copy-Item -LiteralPath $source.FullName -Destination $destinationPath -Force
      }
    } else {
      $dimensions = Save-OptimizedJpeg -Source $source.FullName -Destination $destinationPath -SourceName $source.Name -PreviousSourceName $previousSourceName
      $width = $dimensions.width
      $height = $dimensions.height
    }

    $media += [ordered]@{
      kind = if ($isVideo) { "video" } else { "image" }
      src = $publicMediaPath
      originalName = $source.Name
      alt = if ($isVideo) { "$displayTitle project film" } else { "$displayTitle project visual $sequence" }
      width = $width
      height = $height
    }
  }

  Get-ChildItem -LiteralPath $destinationFolder -File |
    Where-Object { -not $generatedNames.Contains($_.Name) } |
    Remove-Item -Force

  if ($media.Count -eq 0) {
    throw "No supported media found for $($folder.Name)"
  }

  $projects += [ordered]@{
    number = $number
    sourceId = Get-FrontmatterValue -Content $markdown -Key "project_id"
    displayTitle = $displayTitle
    projectName = $projectName
    category = Get-FrontmatterValue -Content $markdown -Key "website_category"
    summary = Get-FrontmatterValue -Content $markdown -Key "website_short_description_en"
    format = Get-FrontmatterValue -Content $markdown -Key "project_type"
    status = Get-FrontmatterValue -Content $markdown -Key "project_status"
    slug = Get-FrontmatterValue -Content $markdown -Key "website_detail_slug"
    media = $media
  }
}

$manifest = [ordered]@{
  generatedAt = (Get-Date).ToUniversalTime().ToString("o")
  source = "docs/Mainproject"
  order = "video-first, then naturally sorted images"
  projects = $projects
}

$manifestJson = $manifest | ConvertTo-Json -Depth 8
$utf8WithoutBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($manifestPath, $manifestJson, $utf8WithoutBom)
Write-Host "Synced $($projects.Count) project detail records to $manifestPath"

