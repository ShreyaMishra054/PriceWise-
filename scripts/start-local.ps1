param(
    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$backend = Join-Path $root "backend"
$logDir = Join-Path $root "logs"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null

if (-not $SkipBuild) {
    Write-Host "Building backend JARs (skipping tests)..." -ForegroundColor Cyan
    Push-Location $backend
    mvn package -DskipTests -q
    Pop-Location
}

$services = @(
    @{ Name = "discovery-server"; Port = 8761; Wait = 8 },
    @{ Name = "user-service"; Port = 8081; Wait = 2 },
    @{ Name = "product-service"; Port = 8082; Wait = 2 },
    @{ Name = "retailer-service"; Port = 8083; Wait = 2 },
    @{ Name = "comparison-service"; Port = 8084; Wait = 2 },
    @{ Name = "price-history-service"; Port = 8085; Wait = 2 },
    @{ Name = "notification-service"; Port = 8086; Wait = 2 },
    @{ Name = "recommendation-service"; Port = 8087; Wait = 2 },
    @{ Name = "api-gateway"; Port = 8080; Wait = 3 }
)

$pids = @()
foreach ($svc in $services) {
    $jar = Get-ChildItem (Join-Path $backend "$($svc.Name)\target\*.jar") | Where-Object { $_.Name -notlike "*.original" } | Select-Object -First 1
    if (-not $jar) {
        throw "JAR not found for $($svc.Name). Run mvn package first."
    }
    $relJar = "$($svc.Name)\target\$($jar.Name)"
    $outLog = Join-Path $logDir "$($svc.Name).out.log"
    $errLog = Join-Path $logDir "$($svc.Name).err.log"
    Write-Host "Starting $($svc.Name) on port $($svc.Port)..." -ForegroundColor Green
    $proc = Start-Process -FilePath "java" -ArgumentList "-Xmx384m", "-jar", "`"$relJar`"" -WorkingDirectory $backend -RedirectStandardOutput $outLog -RedirectStandardError $errLog -PassThru -WindowStyle Hidden
    $pids += "$($svc.Name)=$($proc.Id)"
    Start-Sleep -Seconds $svc.Wait
}

$pids | Set-Content (Join-Path $logDir "service-pids.txt")
Write-Host "All backend services launched! Logs are in $logDir" -ForegroundColor Cyan
