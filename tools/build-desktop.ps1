param([string]$ReleaseName = '26.3-snapshot-1-first', [string]$OfficialDir = 'D:\Game\DNF\1.0.0.34', [switch]$SkipSmoke)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$beta = Join-Path (Split-Path -Parent (Split-Path -Parent $root)) 'Beta\Electron'
if ($ReleaseName -notmatch '^[A-Za-z0-9._-]+$') { throw 'Invalid release name.' }
$out = Join-Path $root "releases\$ReleaseName"
if (Test-Path -LiteralPath $out) { throw "Release exists; use a new name: $out" }
$source = Join-Path $root 'apps\desktop'
$assets = Join-Path $source 'renderer\assets'
New-Item -ItemType Directory -Force -Path $assets | Out-Null
Copy-Item -LiteralPath (Join-Path $beta 'ui\src\assets\official\seasonal\lobby-1600x910.jpg') -Destination (Join-Path $assets 'lobby.jpg')
Copy-Item -LiteralPath (Join-Path (Split-Path -Parent $root) 'Tauri\apps\launcher\src-tauri\icons\site-favicon-512.png') -Destination (Join-Path $assets 'app.png')
$node = Get-Command node -ErrorAction SilentlyContinue
$nodeExe = if ($node) {$node.Source} else {'D:\Ai\Codex\environments\node22\node-v22.23.3-win-x64\node.exe'}
& $nodeExe --test (Join-Path $PSScriptRoot 'desktop-profiles.test.mjs')
if ($LASTEXITCODE -ne 0) {throw 'Profile tests failed.'}
$build = Join-Path $root "target\desktop-build\$ReleaseName"
New-Item -ItemType Directory -Force -Path $build | Out-Null
$asar = Join-Path $build 'app.asar'
& (Join-Path $beta 'tools\pack-asar.ps1') -SourceDir $source -OutFile $asar | Out-Null
$verify = & (Join-Path $beta 'tools\verify-asar.ps1') -AsarPath $asar -SourceDir $source | ConvertFrom-Json
if (!$verify.ok) {throw 'ASAR round-trip verification failed.'}
& (Join-Path $beta 'tools\assemble-runtime.ps1') -AsarPath $asar -OutDir $out -ExeName 'MeowLauncher Max.exe' -VersionJson (Join-Path $root 'version.json') -OfficialDir $OfficialDir | Out-Null
Copy-Item -LiteralPath (Join-Path $root 'docs\首版使用说明.txt') -Destination (Join-Path $out '使用说明.txt')
$report = Join-Path $root "docs\qa\$ReleaseName\smoke.json"
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $report) | Out-Null
if (!$SkipSmoke) {
  $oldRunAsNode = $env:ELECTRON_RUN_AS_NODE
  try {
    Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
    $process = Start-Process -FilePath (Join-Path $out 'MeowLauncher Max.exe') -ArgumentList "--max-smoke-out=`"$report`"" -WindowStyle Hidden -PassThru
    if (!$process.WaitForExit(55000)) {Stop-Process -Id $process.Id -Force; throw 'GUI smoke test timed out.'}
    if (!(Test-Path -LiteralPath $report)) {throw 'GUI smoke report missing.'}
    $smoke = Get-Content -LiteralPath $report -Raw | ConvertFrom-Json
    if (!$smoke.ok) {throw "GUI smoke test failed: $report"}
  } finally {
    if ($null -ne $oldRunAsNode) {$env:ELECTRON_RUN_AS_NODE = $oldRunAsNode}
  }
}
$candidate = [ordered]@{product='MeowLauncher Max';version='26.3-snapshot-1';purpose='First desktop client-entry management build';profileTests=$true;asarVerified=$true;guiSmokePassed=(!$SkipSmoke);accountServiceConnected=$false;gameAcceptance=$false;versions=@('86s4a12','86s4a21','95s5a9','115us','115cn','115kr');source='apps/desktop';report=$report}
$candidate | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path $out 'candidate.json') -Encoding utf8
Write-Output "Ready: $out"
Write-Output "GUI report: $report"
