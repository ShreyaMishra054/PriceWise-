$root = Split-Path -Parent $PSScriptRoot
$pidFile = Join-Path $root "logs\service-pids.txt"
if (Test-Path $pidFile) {
    Get-Content $pidFile | ForEach-Object {
        $parts = $_ -split "="
        if ($parts.Length -eq 2) {
            $procId = [int]$parts[1]
            Stop-Process -Id $procId -Force -ErrorAction SilentlyContinue
            Write-Host "Stopped $($parts[0]) (PID $procId)"
        }
    }
    Remove-Item $pidFile -Force
}
