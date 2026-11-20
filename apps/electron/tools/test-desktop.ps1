$ErrorActionPreference = 'Stop'
$project = Split-Path -Parent $PSScriptRoot
$runtime = Join-Path $project 'vendor/runtime'
$exe = Join-Path $runtime 'MeowLauncher Max Electron.exe'
$reportPath = Join-Path $project 'vendor/smoke-profile/smoke.json'
$started = [DateTime]::UtcNow
$savedNodeMode = $env:ELECTRON_RUN_AS_NODE
try {
  Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
  $candidate = Start-Process -FilePath $exe -ArgumentList '--meow-smoke' -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $runtime 'smoke-stdout.log') -RedirectStandardError (Join-Path $runtime 'smoke-stderr.log')
  if (-not $candidate.WaitForExit(25000)) { $candidate.Kill(); throw 'Candidate smoke timed out.' }
  if ($candidate.ExitCode -ne 0) { throw "Candidate exited with $($candidate.ExitCode)" }
  if (-not (Test-Path -LiteralPath $reportPath) -or (Get-Item -LiteralPath $reportPath).LastWriteTimeUtc -lt $started) { throw 'Fresh smoke report missing.' }
  $report = Get-Content -LiteralPath $reportPath -Raw | ConvertFrom-Json
  if (-not $report.body.Contains('欢迎回来') -or -not $report.loginForm.visible -or -not $report.invalidLoginRejected -or -not $report.settingsBody.Contains('极速客户端')) { throw 'Renderer acceptance failed; inspect smoke.json.' }
  if ($report.rendererErrors.Count -ne 0 -or $report.unsupported.Count -ne 0) { throw 'Renderer startup has unresolved errors; inspect smoke.json.' }
  [pscustomobject]@{Passed=$true; Title=$report.title; Electron=$report.versions.electron; LoginControlsVisible=$report.loginForm.visible; SettingsVerified=$true; RealAccountLoginVerified=$false; GameStarted=$report.gameStarted} | ConvertTo-Json
} finally {
  if ($null -ne $savedNodeMode) { $env:ELECTRON_RUN_AS_NODE = $savedNodeMode }
}
