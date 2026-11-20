param([Parameter(Mandatory=$true)][string]$Stage)
$ErrorActionPreference = 'Stop'
try {
  $base = [IO.Path]::GetFullPath($Stage).TrimEnd('\')
  $manifest = Get-Content -LiteralPath (Join-Path $base 'installation-manifest.json') -Raw -Encoding UTF8 | ConvertFrom-Json
  if ($manifest.schemaVersion -ne 1 -or $manifest.files.Count -lt 1) { throw 'Invalid manifest' }
  foreach ($file in $manifest.files) {
    $target = [IO.Path]::GetFullPath((Join-Path $base $file.path))
    if (-not $target.StartsWith($base + '\', [StringComparison]::OrdinalIgnoreCase)) { throw 'Invalid path' }
    $item = Get-Item -LiteralPath $target
    if ($item.Attributes -band [IO.FileAttributes]::ReparsePoint) { throw 'Linked file' }
    $stream = [IO.File]::OpenRead($target)
    $hasher = [Security.Cryptography.SHA256]::Create()
    try { $digest = [BitConverter]::ToString($hasher.ComputeHash($stream)).Replace('-', '') }
    finally { $stream.Dispose(); $hasher.Dispose() }
    if ($item.Length -ne $file.size -or $digest -ne $file.sha256) { throw 'Integrity check failed' }
  }
  exit 0
} catch { Write-Output ('Package verification failed: ' + $_.Exception.Message); exit 2 }
