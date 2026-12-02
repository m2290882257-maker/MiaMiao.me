param(
    [ValidateSet("start", "stop", "status")]
    [string] $Action = "start",
    [switch] $NoOpen
)

$ErrorActionPreference = "Stop"

$projectRoot = Split-Path -Parent $PSScriptRoot
$launcher = Join-Path $PSScriptRoot "local-preview.mjs"

function Test-NodeExecutable([string] $candidate) {
    if (-not $candidate -or -not (Test-Path -LiteralPath $candidate)) {
        return $false
    }

    try {
        & $candidate --version *> $null
        return $LASTEXITCODE -eq 0
    }
    catch {
        return $false
    }
}

function Resolve-NodeExecutable {
    $candidates = [System.Collections.Generic.List[string]]::new()

    $command = Get-Command node.exe -ErrorAction SilentlyContinue
    if ($command) {
        $candidates.Add($command.Source)
    }

    $candidates.Add((Join-Path $env:ProgramFiles "nodejs\node.exe"))
    $candidates.Add((Join-Path $env:LOCALAPPDATA "Programs\nodejs\node.exe"))
    $candidates.Add((Join-Path $env:USERPROFILE ".cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"))
    $candidates.Add((Join-Path $projectRoot ".preview\runtime\node.exe"))

    $runtimePattern = Join-Path $env:ProgramFiles "WindowsApps\OpenAI.CodexPrimaryRuntime*\dependencies\node\bin\node.exe"
    Get-ChildItem -Path $runtimePattern -ErrorAction SilentlyContinue |
        Sort-Object LastWriteTime -Descending |
        ForEach-Object { $candidates.Add($_.FullName) }

    foreach ($candidate in $candidates | Select-Object -Unique) {
        if (Test-NodeExecutable $candidate) {
            return $candidate
        }
    }

    throw "Node.js was not found. Install Node.js 20 or newer, then try again."
}

Set-Location -LiteralPath $projectRoot
$nodeExecutable = Resolve-NodeExecutable

Write-Host "Mia local preview" -ForegroundColor Cyan
Write-Host "Project: $projectRoot"
Write-Host "Runtime: $nodeExecutable"
Write-Host "Action:  $Action"
Write-Host ""

$arguments = @($launcher, $Action)
if ($Action -eq "start" -and -not $NoOpen) {
    $arguments += "--open"
}

& $nodeExecutable @arguments
exit $LASTEXITCODE
