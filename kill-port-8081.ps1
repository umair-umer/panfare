# Script to kill process using port 8081
Write-Host "Checking for processes using port 8081..." -ForegroundColor Yellow

$port = 8081
$connections = netstat -ano | findstr ":$port"

if ($connections) {
    $pids = $connections | ForEach-Object {
        if ($_ -match '\s+(\d+)\s*$') {
            $matches[1]
        }
    } | Select-Object -Unique
    
    foreach ($pid in $pids) {
        $process = Get-Process -Id $pid -ErrorAction SilentlyContinue
        if ($process) {
            Write-Host "Killing process: $($process.ProcessName) (PID: $pid)" -ForegroundColor Red
            Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
        }
    }
    
    Start-Sleep -Seconds 2
    
    # Verify port is free
    $check = netstat -ano | findstr ":$port"
    if (-not $check) {
        Write-Host "Port $port is now free!" -ForegroundColor Green
    } else {
        Write-Host "Port $port is still in use. Try running as Administrator." -ForegroundColor Yellow
    }
} else {
    Write-Host "Port $port is already free!" -ForegroundColor Green
}


