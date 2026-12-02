$ErrorActionPreference = "Stop"

Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;

public static class MiaCredentialNative {
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    public struct CREDENTIAL {
        public UInt32 Flags;
        public UInt32 Type;
        public string TargetName;
        public string Comment;
        public System.Runtime.InteropServices.ComTypes.FILETIME LastWritten;
        public UInt32 CredentialBlobSize;
        public IntPtr CredentialBlob;
        public UInt32 Persist;
        public UInt32 AttributeCount;
        public IntPtr Attributes;
        public string TargetAlias;
        public string UserName;
    }

    [DllImport("Advapi32.dll", EntryPoint = "CredWriteW", CharSet = CharSet.Unicode, SetLastError = true)]
    public static extern bool CredWrite([In] ref CREDENTIAL userCredential, [In] UInt32 flags);

    [DllImport("Advapi32.dll", EntryPoint = "CredReadW", CharSet = CharSet.Unicode, SetLastError = true)]
    public static extern bool CredRead(string target, UInt32 type, UInt32 flags, out IntPtr credentialPtr);

    [DllImport("Advapi32.dll", EntryPoint = "CredDeleteW", CharSet = CharSet.Unicode, SetLastError = true)]
    public static extern bool CredDelete(string target, UInt32 type, UInt32 flags);

    [DllImport("Advapi32.dll", SetLastError = true)]
    public static extern void CredFree(IntPtr credential);
}
"@

function Read-Request {
    $raw = [Console]::In.ReadToEnd()
    if ([string]::IsNullOrWhiteSpace($raw)) { throw "Missing request payload." }
    return $raw | ConvertFrom-Json
}

function Read-Secret([string]$Target) {
    $credentialPtr = [IntPtr]::Zero
    $found = [MiaCredentialNative]::CredRead($Target, 1, 0, [ref]$credentialPtr)
    if (-not $found) {
        $code = [Runtime.InteropServices.Marshal]::GetLastWin32Error()
        if ($code -eq 1168) { return $null }
        throw [ComponentModel.Win32Exception]::new($code)
    }
    try {
        $credential = [Runtime.InteropServices.Marshal]::PtrToStructure($credentialPtr, [type][MiaCredentialNative+CREDENTIAL])
        if ($credential.CredentialBlobSize -eq 0) { return "" }
        $bytes = New-Object byte[] $credential.CredentialBlobSize
        [Runtime.InteropServices.Marshal]::Copy($credential.CredentialBlob, $bytes, 0, $bytes.Length)
        return [Text.Encoding]::Unicode.GetString($bytes)
    }
    finally {
        [MiaCredentialNative]::CredFree($credentialPtr)
    }
}

$request = Read-Request
$target = [string]$request.target
if ([string]::IsNullOrWhiteSpace($target)) { throw "Missing credential target." }

switch ([string]$request.operation) {
    "status" {
        $secret = Read-Secret $target
        @{ configured = $null -ne $secret -and $secret.Length -gt 0 } | ConvertTo-Json -Compress
    }
    "read" {
        $secret = Read-Secret $target
        if ($null -eq $secret) { @{ configured = $false } | ConvertTo-Json -Compress }
        else { @{ configured = $true; secret = $secret } | ConvertTo-Json -Compress }
    }
    "write" {
        $secret = [string]$request.secret
        if ([string]::IsNullOrWhiteSpace($secret)) { throw "Secret cannot be empty." }
        $pointer = [Runtime.InteropServices.Marshal]::StringToCoTaskMemUni($secret)
        try {
            $credential = New-Object MiaCredentialNative+CREDENTIAL
            $credential.Type = 1
            $credential.TargetName = $target
            $credential.CredentialBlobSize = [Text.Encoding]::Unicode.GetByteCount($secret)
            $credential.CredentialBlob = $pointer
            $credential.Persist = 2
            $credential.UserName = "MiaPortfolio"
            if (-not [MiaCredentialNative]::CredWrite([ref]$credential, 0)) {
                throw [ComponentModel.Win32Exception]::new([Runtime.InteropServices.Marshal]::GetLastWin32Error())
            }
        }
        finally {
            [Runtime.InteropServices.Marshal]::ZeroFreeCoTaskMemUnicode($pointer)
        }
        @{ configured = $true } | ConvertTo-Json -Compress
    }
    "delete" {
        $deleted = [MiaCredentialNative]::CredDelete($target, 1, 0)
        if (-not $deleted) {
            $code = [Runtime.InteropServices.Marshal]::GetLastWin32Error()
            if ($code -ne 1168) { throw [ComponentModel.Win32Exception]::new($code) }
        }
        @{ configured = $false } | ConvertTo-Json -Compress
    }
    default { throw "Unsupported operation." }
}

