# PriceWise Local Setup Guide (Windows / Without Docker)

## Prerequisites
- **Java 21+** (verified on JDK 26 compiling with `--release 21`)
- **Apache Maven 3.9+**
- **Node.js 20+** and **npm 10+**
- **MySQL 8.0** (`MySQL80` Windows service) on `localhost:3306`
- **Redis / Memurai** (`Memurai` Windows service) on `localhost:6379`
- **Apache Kafka** (optional for runtime startup; required for live async event streaming on `localhost:9092`)

---

## 1. Environment Variables (PowerShell)
Configure credentials via environment variables—never hardcode database or SMTP passwords in project files:

```powershell
$env:DB_HOST = "localhost"
$env:DB_PORT = "3306"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "<your-mysql-password>"

$env:REDIS_HOST = "localhost"
$env:REDIS_PORT = "6379"

$env:KAFKA_BOOTSTRAP_SERVERS = "localhost:9092"
$env:JWT_SECRET = "<your-64-byte-or-longer-jwt-signing-secret>"
$env:JWT_EXPIRATION_MS = "86400000"
```

Optional SMTP email settings for `notification-service`:
```powershell
$env:MAIL_HOST = "smtp.gmail.com"
$env:MAIL_PORT = "587"
$env:MAIL_USERNAME = "<your-smtp-email>"
$env:MAIL_PASSWORD = "<your-smtp-app-password>"
```

---

## 2. MySQL 8 Setup
Confirm the `MySQL80` service is running:
```powershell
Get-Service MySQL80
```

Initialize the 6 microservice databases and load the sample Fashion & Electronics catalog:
```powershell
$env:MYSQL_PWD = $env:DB_PASSWORD
Get-Content "database\schema\01_init_databases.sql" -Raw | & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u $env:DB_USERNAME
Get-Content "database\seed-data\02_seed_data.sql" -Raw | & "C:\Program Files\MySQL\MySQL Server 8.0\bin\mysql.exe" -u $env:DB_USERNAME
```

Databases created:
- `pricewise_users` (`users`, `wishlist`)
- `pricewise_products` (`categories`, `products`)
- `pricewise_retailers` (`retailers`, `product_listings`)
- `pricewise_comparisons` (`comparison_logs`)
- `pricewise_history` (`price_history`)
- `pricewise_notifications` (`price_alerts`, `notifications`)

---

## 3. Redis (Memurai) Setup on Windows
Confirm `Memurai` is running on port `6379`:
```powershell
Get-Service Memurai
& "C:\Program Files\Memurai\memurai-cli.exe" ping
# Expected output: PONG
```

---

## 4. Apache Kafka Setup (Optional — Local KRaft Mode Without Docker)
Services start and handle synchronous requests even when Kafka is offline. To enable live asynchronous Kafka event streaming (`retailer-service` $\rightarrow$ `price-history-service` & `notification-service`):
1. Download Apache Kafka 3.9+ binary archive from `https://kafka.apache.org/downloads` and extract to `C:\kafka`.
2. Format KRaft storage and start the broker on `localhost:9092`:
```powershell
$CLUSTER_ID = & "C:\kafka\bin\windows\kafka-storage.bat" random-uuid
& "C:\kafka\bin\windows\kafka-storage.bat" format -t $CLUSTER_ID -c "C:\kafka\config\kraft\server.properties"
& "C:\kafka\bin\windows\kafka-server-start.bat" "C:\kafka\config\kraft\server.properties"
```

---

## 5. Build & Test Backend (First-Time Setup)
```powershell
cd backend
mvn clean test
mvn package -DskipTests
```

---

## 6. Start All 9 Backend Microservices

### Option A: Automated Local Helper Script (Recommended)
From the workspace root:
```powershell
# Launch using existing JARs in backend/*/target:
.\scripts\start-local.ps1 -SkipBuild

# Or package JARs first and launch:
.\scripts\start-local.ps1
```
Wait ~30–40 seconds for all 8 downstream Spring Boot services to complete Hibernate/Eureka registration. Logs are written to `logs\*.out.log` and `logs\*.err.log`. To stop all launched backend processes:
```powershell
.\scripts\stop-local.ps1
```

### Option B: Start Each Microservice Individually
Start `discovery-server` first (`8761`), wait ~8 seconds until Eureka is up, then start the remaining services from `backend/`:

```powershell
# 1. Eureka Discovery Server (8761)
java -Xmx384m -jar "discovery-server\target\discovery-server-1.0.0.jar"

# 2. User Service (8081)
java -Xmx384m -jar "user-service\target\user-service-1.0.0.jar"

# 3. Product Service (8082)
java -Xmx384m -jar "product-service\target\product-service-1.0.0.jar"

# 4. Retailer Integration Service (8083)
java -Xmx384m -jar "retailer-service\target\retailer-service-1.0.0.jar"

# 5. Price Comparison Service (8084)
java -Xmx384m -jar "comparison-service\target\comparison-service-1.0.0.jar"

# 6. Price History Service (8085)
java -Xmx384m -jar "price-history-service\target\price-history-service-1.0.0.jar"

# 7. Notification Service (8086)
java -Xmx384m -jar "notification-service\target\notification-service-1.0.0.jar"

# 8. Recommendation Service (8087)
java -Xmx384m -jar "recommendation-service\target\recommendation-service-1.0.0.jar"

# 9. API Gateway (8080)
java -Xmx384m -jar "api-gateway\target\api-gateway-1.0.0.jar"
```
*(Or replace `java -Xmx384m -jar ...` with `mvn -pl <service-name> spring-boot:run`.)*

---

## 7. Start the React Frontend
```powershell
cd frontend
npm install   # only needed on first run
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### Demo Credentials
- **Customer (`USER`)**: `priya@pricewise.in` / `User@123`
- **Admin (`ADMIN`)**: `admin@pricewise.in` / `Admin@123`
