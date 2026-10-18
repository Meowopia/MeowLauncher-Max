param([string]$Source='')
$ErrorActionPreference='Stop'
$suiteRoot=Split-Path -Parent $PSScriptRoot
$workspaceRoot=Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $suiteRoot))
if(!$Source){$Source=Join-Path $workspaceRoot 'Servers/Server/115US/_upstream/115us-dfolauncher'}
foreach($required in @('gm/go.mod','gm/cmd/gmtool')){
 if(!(Test-Path -LiteralPath (Join-Path $Source $required))){throw "GM upstream dependency missing: $required. Specify -Source with the reviewed 115us-dfolauncher checkout."}
}
$revision=& git -C $Source rev-parse HEAD
if($LASTEXITCODE -ne 0){throw 'Cannot read upstream GM revision'}
$revision=($revision -join '').Trim()
if($revision -ne '2e80468daec25820beaf3d6eceea79a40c6dda31'){throw 'Upstream GM revision differs from reviewed baseline'}
$workspace=Join-Path 'D:/Ai/Codex/workspaces' ('meowgm-native-fixture-'+[guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $workspace | Out-Null
Copy-Item -LiteralPath (Join-Path $Source 'gm') -Destination $workspace -Recurse
$module=Join-Path $workspace 'gm'
Copy-Item -LiteralPath (Join-Path $PSScriptRoot '../apps/manager/tests/native_bridge_fixture_test.go') -Destination (Join-Path $module 'cmd/gmtool/meow_fixture_test.go')
$env:GOCACHE='D:/Ai/Codex/cache/go-mod115'
$env:GOMODCACHE='D:/Ai/Codex/cache/go-mod115/modules'
$env:GOTMPDIR='D:/Ai/Codex/tmp'
$env:TEMP='D:/Ai/Codex/tmp';$env:TMP=$env:TEMP
$env:GOPROXY='https://goproxy.cn,direct'
Push-Location $module
try {
 & D:/Ai/Codex/environments/go1.26.0/bin/go.exe test -mod=readonly ./cmd/gmtool -run '^TestMeowNativeBridge(ReadModifyReceipt|Int64Identifiers)$' -count=1 -v
 if($LASTEXITCODE -ne 0){throw 'Native synthetic fixture failed'}
 Write-Output "Native fixture workspace: $workspace"
} finally {Pop-Location}
