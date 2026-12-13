param(
    [switch]$Build
)

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$backend = Join-Path $root "backend"
$logDir = Join-Path $root "logs"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null

$services = @(
    @{ Name = "discovery-server"; Port = 8761 },
    @{ Name = "user-service"; Port = 8081 },
    @{ Name = "product-service"; Port = 8082 },
    @{ Name = "retailer-service"; Port = 8083 },
    @{ Name = "comparison-service"; Port = 8084 },
    @{ Name = "price-history-service"; Port = 8085 },
    @{ Name = "notification-service"; Port = 8086 },
    @{ Name = "recommendation-service"; Port = 8087 },
    @{ Name = "api-gateway"; Port = 8080 }
)

$missingJar = $services | Where-Object {
    -not (Test-Path (Join-Path $backend "$($_.Name)\target\$($_.Name)-1.0.0.jar"))
}

if ($Build -or $missingJar) {
    Write-Host "Packaging backend JARs..." -ForegroundColor Cyan
    Push-Location $backend
    mvn -o package -DskipTests -q
    if ($LASTEXITCODE -ne 0) {
        mvn package -DskipTests -q
    }
    Pop-Location
}

$pids = @()

function Start-PriceWiseService {
    param([string]$Name, [int]$Port)
    $relJar = "$Name\target\$Name-1.0.0.jar"
    $outLog = Join-Path $logDir "$Name.out.log"
    $errLog = Join-Path $logDir "$Name.err.log"
    Write-Host "Starting $Name on port $Port..." -ForegroundColor Green
    $proc = Start-Process -FilePath "java" `
        -ArgumentList "-Xmx384m", "-jar", "`"$relJar`"" `
        -WorkingDirectory $backend `
        -RedirectStandardOutput $outLog `
        -RedirectStandardError $errLog `
        -PassThru `
        -WindowStyle Hidden
    return "$Name=$($proc.Id)"
}

# 1. Start Eureka Discovery Server first and wait until port 8761 responds
$pids += Start-PriceWiseService -Name "discovery-server" -Port 8761
$eurekaReady = $false
for ($i = 0; $i -lt 25; $i++) {
    try {
        $h = Invoke-RestMethod -Uri "http://localhost:8761/actuator/health" -TimeoutSec 2
        if ($h.status -eq "UP") {
            $eurekaReady = $true
            break
        }
    } catch { }
    Start-Sleep -Seconds 1
}
if (-not $eurekaReady) {
    Write-Warning "Eureka did not report UP within 25s; continuing startup."
}

# 2. Start domain microservices and API Gateway
foreach ($svc in $services | Where-Object { $_.Name -ne "discovery-server" }) {
    $pids += Start-PriceWiseService -Name $svc.Name -Port $svc.Port
    Start-Sleep -Seconds 1
}

$pids | Set-Content (Join-Path $logDir "backend-pids.txt")
Write-Host "All 9 backend services started. PIDs saved to $logDir\backend-pids.txt" -ForegroundColor Cyan
