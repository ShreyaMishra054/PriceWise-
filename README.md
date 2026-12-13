# PriceWise — Smart Multi-Platform Shopping Price Comparison System

PriceWise is a full-stack multi-platform shopping price comparison application focused exclusively on **Fashion & Clothing** and **Electronics**. Customers can search once, compare exact matched listings across multiple online retailers, inspect category-specific specifications, explore historical price charts, save items to a wishlist, and set target-price drop alerts.

---

## Key Features
- **Focused Verticals (Fashion & Electronics Only)**: 11 Fashion & Clothing subcategories (`T-shirts`, `Shirts`, `Hoodies`, `Jackets`, `Jeans`, `Trousers`, `Dresses`, `Shoes`, `Sneakers`, `Watches`, `Accessories`) and 11 Electronics subcategories (`Smartphones`, `Laptops`, `Headphones`, `Earbuds`, `Smartwatches`, `Tablets`, `Monitors`, `Keyboards`, `Mouse`, `Cameras`, `Computer accessories`).
- **Modular Retailer Adapter Architecture**: 12 independent `RetailerAdapter` beans (`AmazonAdapter`, `AmazonFashionAdapter`, `FlipkartAdapter`, `MyntraAdapter`, `AjioAdapter`, `CromaAdapter`, `RelianceDigitalAdapter`, `MeeshoAdapter`, `TataCliqAdapter`, `HnMAdapter`, `ShoppersStopAdapter`, `VijaySalesAdapter`) wrapped with Resilience4j `@CircuitBreaker` and `@Retry` for graceful partial-result degradation.
- **Strict Product Matching & Lowest-Price Calculation**: Matches by brand, SKU/model number, size, and colour; computes `finalPrice = price + deliveryCharge`; highlights the lowest valid listing; calculates savings across retailers.
- **Redis Caching & Eviction**: Caches category lists, product searches, product details, retailer listings, and comparison results with TTLs and automatic eviction on price/catalog updates.
- **Event-Driven Kafka Pipeline**: Price updates emit `ProductPriceUpdatedEvent` and `PriceDropDetectedEvent` consumed by `price-history-service` and `notification-service` with `event_key` deduplication.
- **Bright Commercial SaaS Frontend**: React 18, TypeScript, Vite, Tailwind CSS, TanStack Query, Recharts, React Hook Form, Zod, and Lucide icons using a white (`#FFFFFF`), soft lavender (`#F8F7FF`), light purple (`#EDE9FE`), and soft purple (`#7C3AED`) palette.
- **JWT Authentication & Admin Console**: BCrypt password hashing, `USER` and `ADMIN` roles, protected routes, live price publishing, and retailer outage simulation.

---

## Microservices Overview (9 Services)

| # | Service | Port | MySQL Database | Responsibilities | Primary API Routes |
|---|---|---|---|---|---|
| 1 | `discovery-server` | `8761` | — | Netflix Eureka service registry | `/eureka/**`, `/actuator/health` |
| 2 | `api-gateway` | `8080` | — | Central routing, CORS, JWT validation & header injection | Routes `/api/**`, `/actuator/health` |
| 3 | `user-service` | `8081` | `pricewise_users` | Registration, login, BCrypt, JWT, RBAC, wishlist | `/api/auth/**`, `/api/users/**`, `/api/wishlist/**`, `/api/admin/users/**` |
| 4 | `product-service` | `8082` | `pricewise_products` | Categories, products, specs, search, Redis cache | `/api/categories/**`, `/api/products/**`, `/api/admin/products/**`, `/api/admin/categories/**` |
| 5 | `retailer-service` | `8083` | `pricewise_retailers` | 12 `RetailerAdapter`s, Resilience4j, Kafka price producer | `/api/retailers/**`, `/api/listings/**`, `/api/admin/retailers/**`, `/api/admin/listings/**` |
| 6 | `comparison-service` | `8084` | `pricewise_comparisons` | Strict product matching, lowest-price engine, Feign + Redis | `/api/comparisons/**` |
| 7 | `price-history-service` | `8085` | `pricewise_history` | Kafka consumer, `7d`/`30d`/`90d`/`1y` min/max/avg/trend | `/api/price-history/**` |
| 8 | `notification-service` | `8086` | `pricewise_notifications` | Price alerts, Kafka consumer, deduplication, SMTP/in-app | `/api/alerts/**`, `/api/notifications/**` |
| 9 | `recommendation-service` | `8087` | — | Rule-based value scoring & similar product recommendations | `/api/recommendations/**` |

---

## MySQL Configuration & Environment Variables

PriceWise uses **MySQL 8 exclusively** with one schema per stateful microservice (`pricewise_users`, `pricewise_products`, `pricewise_retailers`, `pricewise_comparisons`, `pricewise_history`, `pricewise_notifications`). Credentials are never hardcoded in source files—configure them via environment variables:

| Variable | Default | Purpose |
|---|---|---|
| `DB_HOST` | `localhost` | MySQL host |
| `DB_PORT` | `3306` | MySQL port |
| `DB_USERNAME` | `root` | MySQL username |
| `DB_PASSWORD` | *(empty — set in env)* | MySQL password (never commit credentials) |
| `REDIS_HOST` | `localhost` | Redis / Memurai host |
| `REDIS_PORT` | `6379` | Redis / Memurai port |
| `KAFKA_BOOTSTRAP_SERVERS` | `localhost:9092` | Apache Kafka bootstrap server |
| `JWT_SECRET` | *(dev fallback in YAML)* | HMAC-SHA signing key (64+ bytes recommended in production) |
| `JWT_EXPIRATION_MS` | `86400000` | JWT token lifetime (24 hours) |
| `EUREKA_URL` | `http://localhost:8761/eureka/` | Eureka registry URL |
| `MAIL_HOST` / `MAIL_PORT` | `smtp.gmail.com` / `587` | Optional SMTP host/port for alert emails |
| `MAIL_USERNAME` / `MAIL_PASSWORD` | *(empty — optional)* | Optional SMTP credentials for email alerts |

---

## JWT Authentication & Role-Based Access Control

1. **Login / Register (`user-service`)**: Passwords are hashed with `BCryptPasswordEncoder`. Upon `POST /api/auth/register` or `POST /api/auth/login`, `user-service` issues a signed JWT containing `sub` (email), `userId`, `name`, and `role` (`USER` or `ADMIN`).
2. **Gateway Enforcement (`JwtAuthGatewayFilter`)**:
   - **Public Routes**: `/api/auth/register`, `/api/auth/login`, `/api/categories/**`, `/api/products/**`, `/api/retailers/**`, `/api/listings/**`, `/api/comparisons/**`, `/api/price-history/**`, `/api/recommendations/**`.
   - **Authenticated Routes (`USER` or `ADMIN`)**: `/api/auth/me`, `/api/users/**`, `/api/wishlist/**`, `/api/alerts/**`, `/api/notifications/**`. Missing/invalid tokens return **HTTP 401**.
   - **Admin-Only Routes (`ADMIN`)**: `/api/admin/**`. Non-admin `USER` tokens return **HTTP 403 Forbidden**.
3. **Identity Propagation**: The API Gateway injects `X-User-Id`, `X-User-Email`, and `X-User-Role` headers into downstream requests (and services also support direct Bearer JWT validation).

---

## Concise API Reference

All external requests route through the **API Gateway** at `http://localhost:8080` and return a standardized `ApiResponse<T>` envelope (`{ success, message, data, errorCode, timestamp }`). See [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md) for full request/response details.

| Method & Path | Auth | Description |
|---|---|---|
| `POST /api/auth/register` | Public | Register a new `USER` account |
| `POST /api/auth/login` | Public | Authenticate and obtain JWT |
| `GET /api/auth/me` | JWT | Fetch current user profile |
| `GET /api/categories` | Public | List Fashion & Electronics subcategories |
| `GET /api/products/search?q=&mainCategory=&categorySlug=&brand=&minRating=` | Public | Search & filter product catalog |
| `GET /api/products/{id}` | Public | Product details & category specifications |
| `GET /api/listings/summary` | Public | Lowest price, discount, and store count per product |
| `GET /api/comparisons/product/{productId}` | Public | Side-by-side retailer comparison & lowest price |
| `GET /api/price-history/product/{productId}?range=7d\|30d\|90d\|1y` | Public | Historical price summary & chart points |
| `GET /api/recommendations/best-deals` | Public | Rule-based best-value deals |
| `GET / POST / DELETE /api/wishlist` | JWT | View, save, or remove wishlist items |
| `GET / POST / DELETE /api/alerts` | JWT | View, create, or delete target-price alerts |
| `GET / PATCH /api/notifications` | JWT | View notifications & mark as read |
| `GET / PATCH /api/admin/**` | ADMIN | Manage users, retailer statuses, and listing prices |

---

## Exact Startup Commands (Windows, Without Docker)

### 1. Start Backend Services
From the workspace root (after initializing MySQL with `database/schema/01_init_databases.sql` and `database/seed-data/02_seed_data.sql` and ensuring `MySQL80` + `Memurai` are running):

```powershell
# Using pre-built JARs (fast startup):
.\scripts\start-local.ps1 -SkipBuild

# Or rebuild JARs and launch all 9 microservices:
.\scripts\start-local.ps1
```
*(Wait ~30–40 seconds after launch for all 8 downstream services to finish Hibernate/Eureka registration. Stop anytime with `.\scripts\stop-local.ps1`.)*

### 2. Start Frontend
```powershell
cd frontend
npm run dev
```
Open **`http://localhost:5173`** (Vite proxies `/api/*` to `http://localhost:8080`).

**Demo Accounts**:
- **Customer (`USER`)**: `priya@pricewise.in` / `User@123`
- **Admin (`ADMIN`)**: `admin@pricewise.in` / `Admin@123`

---

## Project Structure

```text
shopping app/
├── frontend/                  # React + TypeScript + Vite + Tailwind CSS UI
│   └── src/                   # api/, components/ (14), context/, pages/ (12), types/
├── backend/                   # Maven Multi-Module Spring Boot 3.5.16 Microservices
│   ├── common-lib/            # Shared DTOs, Kafka events, exceptions, JwtUtil
│   ├── discovery-server/      # Netflix Eureka (:8761)
│   ├── api-gateway/           # Spring Cloud Gateway + JWT filter (:8080)
│   ├── user-service/          # Auth, JWT, RBAC, Wishlist (:8081)
│   ├── product-service/       # Catalog, Categories, Specs, Redis (:8082)
│   ├── retailer-service/      # 12 RetailerAdapters, Resilience4j, Kafka Producer (:8083)
│   ├── comparison-service/    # Product matching, Lowest price, Feign + Redis (:8084)
│   ├── price-history-service/ # Kafka Consumer, 7d/30d/90d/1y Analytics (:8085)
│   ├── notification-service/  # Price Alerts, Deduplication, Email/In-App (:8086)
│   └── recommendation-service/# Rule-based Deal & Alternative Scorer (:8087)
├── database/
│   ├── schema/01_init_databases.sql
│   └── seed-data/02_seed_data.sql
├── docs/
│   ├── architecture/ARCHITECTURE.md
│   ├── API_DOCUMENTATION.md
│   └── SETUP_GUIDE.md
├── scripts/
│   ├── start-local.ps1
│   └── stop-local.ps1
└── README.md
```

---

## Known Limitations & Data Disclosures
1. **Sample / Mock Retailer Data**: Because real-time public retailer APIs require merchant affiliate credentials, all retailer listings, delivery estimates, and baseline historical charts are clearly flagged (`isMockData=true`, `containsSampleData=true`) with explicit UI and API disclaimers.
2. **Apache Kafka Broker**: Services start and serve all synchronous/database workflows even when Kafka (`localhost:9092`) is offline. Live asynchronous cross-service price-drop streaming (`retailer-service` $\rightarrow$ `price-history-service` & `notification-service`) requires starting a local Kafka broker (see [docs/SETUP_GUIDE.md](docs/SETUP_GUIDE.md)); the Kafka pipeline is also verified via `@EmbeddedKafka` tests.
3. **SMTP Email Notifications**: `notification-service` persists all triggered alerts as in-app notifications; outbound SMTP email delivery is skipped gracefully unless `MAIL_USERNAME` and `MAIL_PASSWORD` environment variables are configured.
4. **Actuator Health Endpoints**: `/actuator/health` is enabled on `discovery-server` (`8761`) and `api-gateway` (`8080`); the 7 domain services expose their domain `/api/**` endpoints directly.
