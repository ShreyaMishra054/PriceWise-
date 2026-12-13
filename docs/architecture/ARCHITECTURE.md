# PriceWise System Architecture

## Overview
PriceWise is a multi-platform shopping price comparison system focused exclusively on **Fashion & Clothing** and **Electronics**. It uses a Spring Boot microservices architecture backed by MySQL 8, Redis (Memurai on Windows), Apache Kafka, Netflix Eureka, Spring Cloud Gateway, OpenFeign, and Resilience4j, paired with a React + TypeScript + Tailwind CSS frontend.

## Microservices & Port Map

| Service | Port | Database | Responsibilities |
|---|---|---|---|
| `discovery-server` | `8761` | — | Netflix Eureka Service Registry |
| `api-gateway` | `8080` | — | Central routing, CORS, JWT validation, `X-User-*` header injection |
| `user-service` | `8081` | `pricewise_users` | Registration, Login, BCrypt, JWT, RBAC (`USER`/`ADMIN`), Wishlist |
| `product-service` | `8082` | `pricewise_products` | Categories (`FASHION`/`ELECTRONICS`), Products, Specs, Redis Caching |
| `retailer-service` | `8083` | `pricewise_retailers` | Modular `RetailerAdapter`s, Resilience4j, Redis, Kafka Price Producer |
| `comparison-service` | `8084` | `pricewise_comparisons` | Exact SKU/Brand/Model/Variant matching, Lowest price calculation, Redis |
| `price-history-service` | `8085` | `pricewise_history` | Kafka consumer, 7d/30d/90d/1y price analytics, Min/Max/Avg/Trend |
| `notification-service` | `8086` | `pricewise_notifications` | Price alerts, Kafka consumer, `event_key` deduplication, In-app & Email |
| `recommendation-service` | `8087` | — | Rule-based value scoring & category-based recommendations |
| `frontend` (Vite) | `5173` | — | Bright SaaS UI proxying `/api/*` to Gateway `:8080` |

## Event-Driven Price Flow (Kafka + Redis)
1. Admin or retailer feed updates a listing price in `retailer-service`.
2. `retailer-service` updates `pricewise_retailers.product_listings`, recalculates discount %, and evicts Redis caches (`pricewise:retailer:*`).
3. `retailer-service` publishes `ProductPriceUpdatedEvent` to `pricewise.product-price-updated` (and `PriceDropDetectedEvent` if price fell).
4. `price-history-service` consumes `ProductPriceUpdatedEvent` and records a new entry in `pricewise_history.price_history`.
5. `notification-service` consumes `ProductPriceUpdatedEvent`, checks `ACTIVE` `price_alerts` where `newPrice <= targetPrice`, deduplicates via `event_key`, saves an in-app notification, emits `PriceAlertTriggeredEvent`, and sends SMTP email if configured.

## Resilience & Reliability
- Each retailer adapter (`AmazonAdapter`, `AmazonFashionAdapter`, `FlipkartAdapter`, `MyntraAdapter`, `AjioAdapter`, `CromaAdapter`, `RelianceDigitalAdapter`, `MeeshoAdapter`, `TataCliqAdapter`, `HnMAdapter`, `ShoppersStopAdapter`, `VijaySalesAdapter`) is wrapped with Resilience4j `@CircuitBreaker` and `@Retry`.
- If a retailer is in `MAINTENANCE` or fails, `retailer-service` and `comparison-service` skip that retailer gracefully, populate `unavailableRetailers`, set `partialResult = true`, and continue returning all healthy retailer listings.
- Redis cache handlers gracefully degrade to MySQL queries if Redis is temporarily unavailable.
