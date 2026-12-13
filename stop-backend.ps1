$root = $PSScriptRoot
$pidFiles = @(
    (Join-Path $root "logs\backend-pids.txt"),
    (Join-Path $root "logs\service-pids.txt")
)

$stoppedAny = $false
foreach ($pidFile in $pidFiles) {
    if (Test-Path $pidFile) {
        Get-Content $pidFile | ForEach-Object {
            $line = $_.Trim()
            if (-not $line) { return }
            $procId = if ($line -match "=(\d+)$") { [int]$Matches[1] } elseif ($line -match "^\d+$") { [int]$line } else { 0 }
            if ($procId -gt 0) {
                $proc = Get-Process -Id $procId -ErrorAction SilentlyContinue
                if ($proc) {
                    Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
                    Write-Host "Stopped $line" -ForegroundColor Yellow
                    $stoppedAny = $true
                }
            }
        }
        Remove-Item $pidFile -Force -ErrorAction SilentlyContinue
    }
}

# Also clean up any stray PriceWise Java processes listening on 8761 or 8080-8087
$ports = @(8761, 8080, 8081, 8082, 8083, 8084, 8085, 8086, 8087)
$netstatLines = netstat -ano | Select-String "LISTENING"
foreach ($p in $ports) {
    foreach ($line in $netstatLines) {
        if ($line.Line -match ":$p\s+.*LISTENING\s+(\d+)$") {
            $pidVal = [int]$Matches[1]
            $proc = Get-Process -Id $pidVal -ErrorAction SilentlyContinue
            if ($proc -and $proc.ProcessName -eq "java") {
                Stop-Process -Id $pidVal -Force -ErrorAction SilentlyContinue
                Write-Host "Stopped Java process on port $p (PID $pidVal)" -ForegroundColor Yellow
                $stoppedAny = $true
            }
        }
    }
}

if (-not $stoppedAny) {
    Write-Host "No running PriceWise backend processes found." -ForegroundColor Gray
} else {
    Write-Host "All PriceWise backend services stopped." -ForegroundColor Cyan
}
