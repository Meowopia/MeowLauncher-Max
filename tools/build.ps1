param([switch]$SkipTests, [switch]$LegacyOnline, [string]$ReleaseName = '26.3-snapshot-1-tauri-ui-r1', [ValidateSet('meowopia-custom','sponsor')][string]$Edition = 'meowopia-custom')
$ErrorActionPreference = 'Stop'
$suiteRoot = Split-Path -Parent $PSScriptRoot
if ($ReleaseName -notmatch '^[A-Za-z0-9._-]+$') { throw 'Invalid release directory name.' }
$releaseDirectory = Join-Path (Join-Path $suiteRoot 'releases') $ReleaseName
if (Test-Path -LiteralPath $releaseDirectory) { throw 'Release directory already exists; use a new candidate name to preserve historical artifacts.' }
$nodeExe = 'D:\Ai\Codex\environments\node22\node-v22.23.3-win-x64\node.exe'
$previousEdition = $env:MEOW_LAUNCHER_EDITION
$previousTarget = $env:CARGO_TARGET_DIR
$env:CARGO_TARGET_DIR = Join-Path $suiteRoot 'target\official-native'
if ($LegacyOnline -and $Edition -eq 'sponsor') { throw 'Generic edition cannot use the Meowopia legacy channel.' }
$env:MEOW_LAUNCHER_EDITION = $Edition
$cargoCommand = Get-Command cargo -ErrorAction SilentlyContinue
if (-not $cargoCommand) {
    $cargoBin = 'D:\Ai\Codex\environments\cargo\bin'
    $env:CARGO_HOME = 'D:\Ai\Codex\environments\cargo'
    $env:RUSTUP_HOME = 'D:\Ai\Codex\environments\rustup'
    if (Test-Path (Join-Path $cargoBin 'cargo.exe')) { $env:PATH = "$cargoBin;$env:PATH" }
}
Push-Location $suiteRoot
try {
    if ($Edition -eq 'meowopia-custom') {
        & $nodeExe tools/build-official-ui.mjs
        if ($LASTEXITCODE -ne 0) { throw 'Shared official renderer build failed.' }
    }
    if (-not $SkipTests) {
        cargo test -p meow-launcher-core --locked
        if ($LASTEXITCODE -ne 0) { throw 'Core tests failed.' }
        & $nodeExe --test tools/model.test.mjs
        if ($LASTEXITCODE -ne 0) { throw 'UI model tests failed.' }
    }
    if ($LegacyOnline) { cargo build -p meow-launcher --release --features legacy-online --locked }
    else { cargo build -p meow-launcher --release --locked }
    if ($LASTEXITCODE -ne 0) { throw 'Desktop build failed.' }
    New-Item -ItemType Directory -Path $releaseDirectory | Out-Null
    $exeName = if ($Edition -eq 'sponsor') { 'MeowLauncher.exe' } else { 'MeowLauncher Max.exe' }
    Copy-Item -LiteralPath 'target\official-native\release\meow-launcher.exe' -Destination (Join-Path $releaseDirectory $exeName)
    if ($Edition -eq 'sponsor') { Copy-Item -LiteralPath 'docs\普通版使用说明.txt' -Destination (Join-Path $releaseDirectory '使用说明.txt') }
    else { Copy-Item -LiteralPath 'docs\使用说明.txt' -Destination $releaseDirectory }
    Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path $releaseDirectory $exeName) | Format-List
    Write-Output "Build ready: $releaseDirectory"
} finally { $env:MEOW_LAUNCHER_EDITION = $previousEdition; $env:CARGO_TARGET_DIR = $previousTarget; Pop-Location }
