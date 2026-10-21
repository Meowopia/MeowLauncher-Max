param([string]$ReleaseName = '26.3-snapshot-1-official-r1', [string]$NodeDir = 'D:\Ai\Codex\environments\node22\node-v22.23.3-win-x64', [string]$OfficialDir = 'D:\Game\DNF\1.0.0.34')
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$beta = Join-Path (Split-Path -Parent (Split-Path -Parent $root)) 'Beta\Electron'
if ($ReleaseName -notmatch '^[A-Za-z0-9._-]+$') {throw 'Invalid release name.'}
$out = Join-Path $root "releases\$ReleaseName"
if (Test-Path -LiteralPath $out) {throw "Candidate already exists: $out"}
$build = Join-Path $root "target\official-build\$ReleaseName"
$stage = Join-Path $build 'app'
$ui = Join-Path $build 'ui'
$env:Path = "$NodeDir;$env:Path"
& (Join-Path $NodeDir 'node.exe') --test (Join-Path $PSScriptRoot 'max-account.test.mjs') (Join-Path $PSScriptRoot 'max-admission.test.mjs')
if ($LASTEXITCODE -ne 0) {throw 'Max account tests failed.'}
New-Item -ItemType Directory -Path $stage -Force | Out-Null
Copy-Item -Path (Join-Path $beta 'src\*') -Destination $stage -Recurse -Force
Copy-Item -Path (Join-Path $root 'apps\official\*.mjs') -Destination (Join-Path $stage 'main\modules') -Force
& (Join-Path $NodeDir 'node.exe') (Join-Path $PSScriptRoot 'stage-admission.mjs') $stage
if ($LASTEXITCODE -ne 0) {throw 'Private admission staging failed.'}
$package = Get-Content -LiteralPath (Join-Path $stage 'package.json') -Raw | ConvertFrom-Json
$package.name = 'meowlauncher-max'; $package.productName = 'MeowLauncher Max'
$package.description = 'MeowLauncher Max - official launcher layout with Meowopia platform account'
$package | ConvertTo-Json -Depth 5 | Set-Content -LiteralPath (Join-Path $stage 'package.json') -Encoding utf8NoBOM
Push-Location (Join-Path $beta 'ui')
try {
  & (Join-Path $NodeDir 'node.exe') 'node_modules\vite\bin\vite.js' build --outDir $ui
  if ($LASTEXITCODE -ne 0) {throw 'Official renderer build failed.'}
} finally {Pop-Location}
$asar = Join-Path $build 'app.asar'
& (Join-Path $beta 'tools\pack-asar.ps1') -SourceDir $stage -ExtraDir $ui -ExtraName 'ui' -OutFile $asar | Out-Null
$verify = & (Join-Path $beta 'tools\verify-asar.ps1') -AsarPath $asar -SourceDir $stage -ExtraDir $ui -ExtraName 'ui' | ConvertFrom-Json
if (!$verify.ok) {throw 'ASAR verification failed.'}
& (Join-Path $beta 'tools\assemble-runtime.ps1') -AsarPath $asar -OutDir $out -ExeName 'MeowLauncher Max.exe' -VersionJson (Join-Path $root 'version.json') -OfficialDir $OfficialDir | Out-Null
Copy-Item -LiteralPath (Join-Path $root 'docs\官版底板首版说明.txt') -Destination (Join-Path $out '使用说明.txt')
$qa = Join-Path $root "docs\qa\$ReleaseName"
New-Item -ItemType Directory -Path $qa -Force | Out-Null
$report = Join-Path $qa 'smoke.json'
$oldRunAsNode = $env:ELECTRON_RUN_AS_NODE
try {
  Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
  $process = Start-Process -FilePath (Join-Path $out 'MeowLauncher Max.exe') -ArgumentList "--max-smoke-test --max-smoke-out=`"$report`"" -WindowStyle Hidden -PassThru
  if (!$process.WaitForExit(55000)) {Stop-Process -Id $process.Id -Force; throw 'GUI smoke timed out.'}
  if (!(Test-Path -LiteralPath $report)) {throw 'Missing GUI smoke report.'}
  $smoke = Get-Content -LiteralPath $report -Raw | ConvertFrom-Json
  if (!$smoke.ok) {throw "GUI smoke failed: $report"}
} finally {if ($null -ne $oldRunAsNode) {$env:ELECTRON_RUN_AS_NODE = $oldRunAsNode}}
$info = [ordered]@{product='MeowLauncher Max';version='26.3-snapshot-1';base='Beta official launcher shell';source='Beta/src + Beta/ui + Max/apps/official';asarVerified=$true;guiSmokePassed=$true;accountProtocolImplemented='platform-session-v1';platform='https://mrad.meowopia.com';liveAccountLoginVerified=$false;gameAcceptance=$false;report=$report}
$info | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path $out 'candidate.json') -Encoding utf8
Write-Output "Ready: $out"
Write-Output "Report: $report"
