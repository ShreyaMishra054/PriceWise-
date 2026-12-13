# PriceWise REST API Documentation

All external requests pass through the **API Gateway** at `http://localhost:8080`.
Protected endpoints require `Authorization: Bearer <JWT_TOKEN>`, and admin endpoints require `role = ADMIN`.

## Standard Response Envelope (`ApiResponse<T>`)
```json
{
  "success": true,
  "message": "Success",
  "data": {},
  "timestamp": "2026-12-13T09:00:00Z"
}
```
Validation errors return HTTP `400` with `errorCode: "VALIDATION_ERROR"` and field-level `errors`.

---

## 1. Authentication & Users (`user-service` :8081)
- `POST /api/auth/register` — Register a new `USER` account (`{ name, email, password }`)
- `POST /api/auth/login` — Authenticate and receive JWT (`{ email, password }`)
- `GET /api/auth/me` — Get current authenticated user profile (JWT required)
- `GET /api/users/me` — Get user profile (JWT required)
- `PUT /api/users/me` — Update display name (JWT required)
- `GET /api/admin/users` — List all users (`ADMIN`)
- `PATCH /api/admin/users/{id}` — Update user role or enabled status (`ADMIN`)

## 2. Wishlist (`user-service` :8081)
- `GET /api/wishlist` — Get current user's saved products (JWT required)
- `POST /api/wishlist` — Save product to wishlist (`{ productId, productName, brand, imageUrl, trackedPrice, currentLowestPrice }`)
- `DELETE /api/wishlist/{productId}` — Remove product from wishlist (JWT required)
- `GET /api/wishlist/check/{productId}` — Check if product is saved (JWT required)

## 3. Products & Categories (`product-service` :8082)
- `GET /api/categories?mainCategory=FASHION|ELECTRONICS` — List active categories (Redis cached)
- `GET /api/products` — List active products with optional filters
- `GET /api/products/search?q=&mainCategory=&categorySlug=&brand=&minRating=` — Search & filter catalog (Redis cached)
- `GET /api/products/brands?mainCategory=` — List distinct brands
- `GET /api/products/{id}` — Full product details & category specifications (Redis cached)
- `GET /api/products/{id}/related` — Related products in the same subcategory
- `POST /api/admin/products` — Create product (`ADMIN`)
- `PUT /api/admin/products/{id}` — Update product and evict cache (`ADMIN`)
- `DELETE /api/admin/products/{id}` — Soft-deactivate product (`ADMIN`)
- `POST /api/admin/categories` — Create category (`ADMIN`)
- `PUT /api/admin/categories/{id}` — Update category (`ADMIN`)

## 4. Retailers & Listings (`retailer-service` :8083)
- `GET /api/retailers?category=FASHION|ELECTRONICS` — List retailers and adapter integration status
- `GET /api/listings/product/{productId}` — Fetch normalized listings from all matching `RetailerAdapter`s (Redis cached)
- `GET /api/listings/summary` — Map of `productId -> { lowestPrice, originalPrice, maxDiscountPercentage, retailerCount, lowestRetailerName }` (Redis cached)
- `GET /api/admin/listings` — View all retailer listings (`ADMIN`)
- `PATCH /api/admin/listings/{listingId}/price` — Update price (`{ newPrice, productName }`), evict Redis cache, publish Kafka `ProductPriceUpdatedEvent` (`ADMIN`)
- `PATCH /api/admin/retailers/{id}/status` — Toggle `ACTIVE_MOCK` / `MAINTENANCE` to test Resilience4j (`ADMIN`)

## 5. Price Comparison (`comparison-service` :8084)
- `GET /api/comparisons/product/{productId}?size=&colour=` — Exact product match, final price (`price + deliveryCharge`), lowest-price highlight, savings, unavailable retailers list, and sample-data disclaimer (Redis cached)
- `GET /api/comparisons/deals?mainCategory=&limit=12` — Top deals ranked by discount depth

## 6. Price History (`price-history-service` :8085)
- `GET /api/price-history/product/{productId}?range=7d|30d|90d|1y` — Historical price points + `currentPrice`, `lowestPrice`, `highestPrice`, `averagePrice`, `trend`, and demonstration disclaimer
- `POST /api/price-history/record` — Record price observation

## 7. Price Alerts & Notifications (`notification-service` :8086)
- `GET /api/alerts` — List user's active & triggered price alerts (JWT required)
- `POST /api/alerts` — Create target price alert (`{ productId, productName, targetPrice, currentPrice }`) (JWT required)
- `DELETE /api/alerts/{id}` — Remove alert (JWT required)
- `GET /api/notifications` — List user's in-app notifications (JWT required)
- `PATCH /api/notifications/{id}/read` — Mark notification as read (JWT required)

## 8. Recommendations (`recommendation-service` :8087)
- `GET /api/recommendations/best-deals?mainCategory=&limit=8` — Rule-based best-value deals
- `GET /api/recommendations/product/{productId}` — Recommended alternatives for a product

## 9. Health & Discovery
- `GET http://localhost:8761/actuator/health` — Eureka discovery server health
- `GET http://localhost:8080/actuator/health` — API Gateway health
