$ErrorActionPreference = 'Stop'
$previewRoot = Split-Path -Parent $PSScriptRoot
$previewState = Join-Path $previewRoot '.preview-state'
$nodePath = 'C:\Program Files\nodejs\node.exe'
$nextPath = Join-Path $previewRoot 'node_modules\next\dist\bin\next'
New-Item -ItemType Directory -Path $previewState -Force | Out-Null
$mutex = [Threading.Mutex]::new($false, 'Local\ObtriqWebsitePreview4320')
if (-not $mutex.WaitOne(0)) { exit 0 }
try {
 while ($true) {
  # Never take over an occupied port or stop an unrelated process.
  if (Get-NetTCPConnection -LocalPort 4320 -State Listen -ErrorAction SilentlyContinue) { Start-Sleep -Seconds 5; continue }
  try {
   $outLog = Join-Path $previewState 'stdout.log'
   $errLog = Join-Path $previewState 'stderr.log'
   foreach ($log in @($outLog,$errLog)) {
    if (Test-Path -LiteralPath $log) { [IO.File]::Copy($log, $log+'.previous', $true) }
   }
   $child = Start-Process -FilePath $nodePath -ArgumentList @(('"'+$nextPath+'"'),'dev','--hostname','127.0.0.1','--port','4320') -WorkingDirectory $previewRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput $outLog -RedirectStandardError $errLog
   [IO.File]::WriteAllText((Join-Path $previewState 'runtime.json'),(@{workerPid=$child.Id;port=4320;mode='local-development';independent=$true;startedAt=[DateTime]::UtcNow.ToString('o')}|ConvertTo-Json -Compress))
   while (-not $child.WaitForExit(5000)) {
    if ((Get-Item -LiteralPath $outLog,$errLog -ErrorAction SilentlyContinue | Measure-Object Length -Sum).Sum -gt 16MB) { $child.Kill(); $child.WaitForExit(); break }
   }
  } catch {
   [IO.File]::WriteAllText((Join-Path $previewState 'supervisor-error.txt'),'Local preview startup failed. Check the bounded preview logs and installed Node/Next paths.')
  }
  Start-Sleep -Seconds 5
 }
} finally { $mutex.ReleaseMutex(); $mutex.Dispose() }
