-- PriceWise MySQL 8 Database Schema Initialization
-- Creates separate databases per microservice boundary

CREATE DATABASE IF NOT EXISTS pricewise_users CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS pricewise_products CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS pricewise_retailers CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS pricewise_comparisons CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS pricewise_history CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS pricewise_notifications CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ============================================================
-- 1. USER SERVICE DATABASE (pricewise_users)
-- ============================================================
USE pricewise_users;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_users_email (email),
    INDEX idx_users_role (role)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS wishlist (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    brand VARCHAR(120),
    image_url VARCHAR(512),
    tracked_price DECIMAL(12,2),
    current_lowest_price DECIMAL(12,2),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_wishlist_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY uk_wishlist_user_product (user_id, product_id),
    INDEX idx_wishlist_user (user_id)
) ENGINE=InnoDB;

-- ============================================================
-- 2. PRODUCT SERVICE DATABASE (pricewise_products)
-- ============================================================
USE pricewise_products;

CREATE TABLE IF NOT EXISTS categories (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    main_category VARCHAR(30) NOT NULL,
    description VARCHAR(500),
    icon VARCHAR(60),
    display_order INT NOT NULL DEFAULT 0,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_categories_main (main_category),
    INDEX idx_categories_slug (slug)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    sku VARCHAR(80) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(120) NOT NULL,
    category_id BIGINT NOT NULL,
    main_category VARCHAR(30) NOT NULL,
    model_number VARCHAR(120),
    variant_group VARCHAR(120),
    description TEXT,
    image_url VARCHAR(512),
    gallery_urls JSON,
    specifications JSON,
    available_sizes JSON,
    available_colours JSON,
    material_info VARCHAR(255),
    average_rating DECIMAL(3,2) DEFAULT 0.00,
    review_count INT DEFAULT 0,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_products_category FOREIGN KEY (category_id) REFERENCES categories(id),
    INDEX idx_products_category (category_id),
    INDEX idx_products_main_cat (main_category),
    INDEX idx_products_brand (brand),
    INDEX idx_products_name (name)
) ENGINE=InnoDB;

-- ============================================================
-- 3. RETAILER INTEGRATION DATABASE (pricewise_retailers)
-- ============================================================
USE pricewise_retailers;

CREATE TABLE IF NOT EXISTS retailers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    retailer_name VARCHAR(120) NOT NULL,
    website_url VARCHAR(255) NOT NULL,
    logo_text VARCHAR(50),
    supported_category VARCHAR(30) NOT NULL,
    integration_status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE_MOCK',
    data_source_label VARCHAR(120) NOT NULL DEFAULT 'Sample / Mock Retailer Feed',
    avg_latency_ms INT DEFAULT 45,
    last_synced_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_retailers_code (code),
    INDEX idx_retailers_cat (supported_category)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS product_listings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    product_sku VARCHAR(80) NOT NULL,
    retailer_id BIGINT NOT NULL,
    retailer_product_id VARCHAR(120) NOT NULL,
    matched_brand VARCHAR(120) NOT NULL,
    matched_model VARCHAR(120),
    size VARCHAR(40),
    colour VARCHAR(60),
    variant VARCHAR(100),
    price DECIMAL(12,2) NOT NULL,
    original_price DECIMAL(12,2),
    discount_percentage DECIMAL(5,2) DEFAULT 0.00,
    rating DECIMAL(3,2) DEFAULT 4.00,
    review_count INT DEFAULT 0,
    delivery_charge DECIMAL(10,2) DEFAULT 0.00,
    estimated_delivery VARCHAR(80),
    return_policy VARCHAR(160),
    in_stock BOOLEAN NOT NULL DEFAULT TRUE,
    purchase_url VARCHAR(512) NOT NULL,
    is_mock_data BOOLEAN NOT NULL DEFAULT TRUE,
    last_updated TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_listings_retailer FOREIGN KEY (retailer_id) REFERENCES retailers(id),
    UNIQUE KEY uk_listing_retailer_product (retailer_id, retailer_product_id),
    INDEX idx_listings_product (product_id),
    INDEX idx_listings_sku (product_sku),
    INDEX idx_listings_price (price)
) ENGINE=InnoDB;

-- ============================================================
-- 4. COMPARISON SERVICE DATABASE (pricewise_comparisons)
-- ============================================================
USE pricewise_comparisons;

CREATE TABLE IF NOT EXISTS comparison_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    product_sku VARCHAR(80),
    lowest_listing_id BIGINT,
    lowest_retailer_name VARCHAR(120),
    lowest_final_price DECIMAL(12,2),
    highest_final_price DECIMAL(12,2),
    savings_amount DECIMAL(12,2),
    listings_count INT DEFAULT 0,
    unavailable_retailers JSON,
    compared_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_comp_product (product_id),
    INDEX idx_comp_time (compared_at)
) ENGINE=InnoDB;

-- ============================================================
-- 5. PRICE HISTORY DATABASE (pricewise_history)
-- ============================================================
USE pricewise_history;

CREATE TABLE IF NOT EXISTS price_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_id BIGINT NOT NULL,
    product_listing_id BIGINT NOT NULL,
    retailer_code VARCHAR(50) NOT NULL,
    retailer_name VARCHAR(120) NOT NULL,
    price DECIMAL(12,2) NOT NULL,
    original_price DECIMAL(12,2),
    is_sample_data BOOLEAN NOT NULL DEFAULT TRUE,
    recorded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_history_product_time (product_id, recorded_at),
    INDEX idx_history_listing_time (product_listing_id, recorded_at)
) ENGINE=InnoDB;

-- ============================================================
-- 6. NOTIFICATION SERVICE DATABASE (pricewise_notifications)
-- ============================================================
USE pricewise_notifications;

CREATE TABLE IF NOT EXISTS price_alerts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    user_email VARCHAR(180) NOT NULL,
    product_id BIGINT NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    target_price DECIMAL(12,2) NOT NULL,
    current_price DECIMAL(12,2),
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    last_triggered_price DECIMAL(12,2) NULL,
    last_triggered_at TIMESTAMP NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_alerts_product_status (product_id, status),
    INDEX idx_alerts_user_status (user_id, status)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    alert_id BIGINT NULL,
    product_id BIGINT,
    title VARCHAR(200) NOT NULL,
    message VARCHAR(500) NOT NULL,
    event_key VARCHAR(160) UNIQUE,
    channel VARCHAR(30) NOT NULL DEFAULT 'IN_APP',
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_notifications_user_read (user_id, is_read),
    INDEX idx_notifications_created (created_at)
) ENGINE=InnoDB;
