param(
  [Parameter(Mandatory=$true)][string]$Target,
  [switch]$DryRun
)
$ErrorActionPreference = 'Stop'
$set = Join-Path $PSScriptRoot 'upstream-files'
if (-not (Test-Path $set)) { throw "overlay file set not found: $set" }
$Target = (Resolve-Path -LiteralPath $Target).Path
if (-not (Test-Path (Join-Path $Target 'packages\launcher-core'))) {
  throw "target does not look like a MeowLauncher clone: $Target"
}
$files = Get-ChildItem $set -Recurse -File
$copied = 0
foreach ($f in $files) {
  $rel = $f.FullName.Substring($set.Length + 1)
  $dst = Join-Path $Target $rel
  $dir = Split-Path $dst -Parent
  if ($DryRun) { Write-Output ("[dry-run] " + $rel); $copied++; continue }
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
  Copy-Item -LiteralPath $f.FullName -Destination $dst -Force
  $copied++
}
Write-Output ("overlay applied: " + $copied + " files -> " + $Target)
$mp = Join-Path $Target 'packages\launcher-core\src\max_production.rs'
if (Test-Path $mp) {
  if (-not (Select-String -Path $mp -Pattern 'arad\.meowopia\.com' -Quiet)) {
    throw 'sanity check failed: max_production.rs does not contain real endpoints'
  }
  Write-Output 'sanity check passed: real endpoints restored'
}
