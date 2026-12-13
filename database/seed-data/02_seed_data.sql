-- PriceWise Sample / Demonstration Seed Data
-- Note: All retailer prices, listings, and historical price points are sample/demonstration data
-- for local development and evaluation. Never presented as live retailer prices.

-- ============================================================
-- 1. CATEGORIES (Fashion & Clothing + Electronics ONLY)
-- ============================================================
USE pricewise_products;

INSERT INTO categories (id, name, slug, main_category, description, icon, display_order, active) VALUES
(1, 'T-shirts', 't-shirts', 'FASHION', 'Crew neck, polo, oversized, and graphic t-shirts', 'Shirt', 1, TRUE),
(2, 'Shirts', 'shirts', 'FASHION', 'Formal, casual, oxford, and linen shirts', 'Shirt', 2, TRUE),
(3, 'Hoodies', 'hoodies', 'FASHION', 'Pullover, zip-up, and heavyweight fleece hoodies', 'Sparkles', 3, TRUE),
(4, 'Jackets', 'jackets', 'FASHION', 'Denim, bomber, puffer, and winter jackets', 'Layers', 4, TRUE),
(5, 'Jeans', 'jeans', 'FASHION', 'Slim, straight, relaxed, and tapered denim jeans', 'Scissors', 5, TRUE),
(6, 'Trousers', 'trousers', 'FASHION', 'Chinos, formal trousers, and cargo pants', 'Ruler', 6, TRUE),
(7, 'Dresses', 'dresses', 'FASHION', 'Casual, midi, wrap, and evening dresses', 'Sparkle', 7, TRUE),
(8, 'Shoes', 'shoes', 'FASHION', 'Formal leather shoes, loafers, and boots', 'Footprints', 8, TRUE),
(9, 'Sneakers', 'sneakers', 'FASHION', 'Running, lifestyle, and court sneakers', 'Zap', 9, TRUE),
(10, 'Watches', 'watches', 'FASHION', 'Analog, chronograph, and minimalist wristwatches', 'Watch', 10, TRUE),
(11, 'Accessories', 'accessories', 'FASHION', 'Belts, sunglasses, backpacks, and wallets', 'ShoppingBag', 11, TRUE),
(12, 'Smartphones', 'smartphones', 'ELECTRONICS', '5G flagship and midrange smartphones', 'Smartphone', 12, TRUE),
(13, 'Laptops', 'laptops', 'ELECTRONICS', 'Ultrabooks, gaming, and creator laptops', 'Laptop', 13, TRUE),
(14, 'Headphones', 'headphones', 'ELECTRONICS', 'ANC over-ear and studio wireless headphones', 'Headphones', 14, TRUE),
(15, 'Earbuds', 'earbuds', 'ELECTRONICS', 'True wireless ANC earbuds and neckbands', 'Ear', 15, TRUE),
(16, 'Smartwatches', 'smartwatches', 'ELECTRONICS', 'AMOLED fitness and GPS smartwatches', 'Watch', 16, TRUE),
(17, 'Tablets', 'tablets', 'ELECTRONICS', 'Productivity tablets and stylus slates', 'Tablet', 17, TRUE),
(18, 'Monitors', 'monitors', 'ELECTRONICS', '4K IPS, ultrawide, and high-refresh monitors', 'Monitor', 18, TRUE),
(19, 'Keyboards', 'keyboards', 'ELECTRONICS', 'Mechanical and wireless productivity keyboards', 'Keyboard', 19, TRUE),
(20, 'Mouse', 'mouse', 'ELECTRONICS', 'Ergonomic wireless and precision gaming mice', 'Mouse', 20, TRUE),
(21, 'Cameras', 'cameras', 'ELECTRONICS', 'Mirrorless cameras, action cams, and lenses', 'Camera', 21, TRUE),
(22, 'Computer accessories', 'computer-accessories', 'ELECTRONICS', 'USB-C hubs, SSDs, laptop stands, and webcams', 'Cpu', 22, TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description);

-- ============================================================
-- 2. PRODUCTS (22 Curated Products across Fashion & Electronics)
-- ============================================================
INSERT INTO products (id, sku, name, brand, category_id, main_category, model_number, variant_group, description, image_url, gallery_urls, specifications, available_sizes, available_colours, material_info, average_rating, review_count, active) VALUES
(1, 'PW-FASH-HOOD-001', 'Men''s Black Hoodie', 'UrbanThread', 3, 'FASHION', 'UT-HD-BLK-400', 'UT-HOODIE-CORE',
 'Heavyweight 400 GSM combed cotton fleece pullover hoodie with brushed interior, double-lined hood, kangaroo pocket, and ribbed cuffs.',
 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','UrbanThread','Fabric','80% Combed Cotton, 20% Recycled Polyester (400 GSM)','Size','S, M, L, XL, XXL','Colour','Jet Black','Fit','Relaxed Regular Fit','Material','French Terry Brushed Fleece','Care','Machine wash cold, tumble dry low'),
 JSON_ARRAY('S','M','L','XL','XXL'), JSON_ARRAY('Jet Black','Charcoal Grey','Navy Blue'),
 '80% Combed Cotton, 20% Recycled Polyester Fleece', 4.60, 2840, TRUE),

(2, 'PW-FASH-TSH-002', 'Essential Supima Crew Neck T-Shirt', 'ModaCraft', 1, 'FASHION', 'MC-TS-SUP-02', 'MC-TSHIRT-SUP',
 'Ultra-soft extra-long staple Supima cotton crew neck tee engineered for breathable all-day comfort and shape retention.',
 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1521572163474-6864f95609a7?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','ModaCraft','Fabric','100% Supima Cotton (200 GSM)','Size','S, M, L, XL','Colour','Cloud White','Fit','Tailored Slim Fit','Material','Single Jersey Knit'),
 JSON_ARRAY('S','M','L','XL'), JSON_ARRAY('Cloud White','Midnight Black','Sage Green'),
 '100% Supima Combed Cotton', 4.50, 1950, TRUE),

(3, 'PW-FASH-SHIRT-003', 'Tailored Oxford Button-Down Shirt', 'Louis Philippe', 2, 'FASHION', 'LP-OXF-BLU-10', 'LP-OXFORD',
 'Crisp woven cotton oxford shirt with button-down collar, mother-of-pearl style buttons, and wrinkle-resistant finish.',
 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Louis Philippe','Fabric','100% Egyptian Cotton Oxford','Size','38, 40, 42, 44','Colour','Sky Blue','Fit','Modern Slim Fit','Material','Breathable Basketweave Cotton'),
 JSON_ARRAY('38','40','42','44'), JSON_ARRAY('Sky Blue','Crisp White','Lavender'),
 '100% Cotton Oxford Weave', 4.45, 1120, TRUE),

(4, 'PW-FASH-JACK-004', 'Classic Indigo Denim Trucker Jacket', 'Levi''s', 4, 'FASHION', 'LV-TRK-IND-723', 'LV-TRUCKER',
 'Iconic structured denim trucker jacket featuring metal shank buttons, dual chest flap pockets, and timeless indigo wash.',
 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Levi''s','Fabric','99% Cotton, 1% Elastane (13.5 oz Denim)','Size','S, M, L, XL','Colour','Deep Indigo','Fit','Regular Classic Fit','Material','Rigid Stretch Selvedge-Inspired Denim'),
 JSON_ARRAY('S','M','L','XL'), JSON_ARRAY('Deep Indigo','Washed Black'),
 '99% Cotton, 1% Elastane Denim', 4.70, 3210, TRUE),

(5, 'PW-FASH-JEAN-005', '511 Slim Fit Stretch Jeans', 'Levi''s', 5, 'FASHION', 'LV-511-SLM-05', 'LV-511',
 'Modern slim fit jeans sitting below the waist with subtle stretch recovery for unrestricted daily movement.',
 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Levi''s','Fabric','98% Cotton, 2% Elastane','Size','30, 32, 34, 36','Colour','Dark Stonewash','Fit','Slim Fit','Material','Comfort Stretch Denim'),
 JSON_ARRAY('30','32','34','36'), JSON_ARRAY('Dark Stonewash','Charcoal'),
 '98% Cotton, 2% Elastane', 4.55, 4120, TRUE),

(6, 'PW-FASH-TROU-006', 'Flex Stretch Tapered Chinos', 'H&M', 6, 'FASHION', 'HM-CHN-KHK-06', 'HM-CHINOS',
 'Clean-front tailored twill chinos crafted from organic cotton stretch blend with side slant pockets.',
 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','H&M','Fabric','97% Organic Cotton, 3% Elastane Twill','Size','30, 32, 34, 36','Colour','Warm Sand Khaki','Fit','Tapered Fit','Material','Peached Cotton Twill'),
 JSON_ARRAY('30','32','34','36'), JSON_ARRAY('Warm Sand Khaki','Navy','Olive'),
 '97% Organic Cotton, 3% Elastane Twill', 4.35, 890, TRUE),

(7, 'PW-FASH-DRESS-007', 'Floral Pleated Midi Wrap Dress', 'Zara Studio', 7, 'FASHION', 'ZS-DRS-LAV-07', 'ZS-MIDI-WRAP',
 'Fluid georgette midi wrap dress featuring subtle lavender floral print, flutter sleeves, and adjustable waist tie.',
 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Zara Studio','Fabric','100% Viscose Georgette with Cotton Lining','Size','XS, S, M, L','Colour','Soft Lavender Print','Fit','A-Line Flared Fit','Material','Breathable Woven Viscose'),
 JSON_ARRAY('XS','S','M','L'), JSON_ARRAY('Soft Lavender Print','Ivory Rose'),
 '100% Viscose Georgette', 4.65, 1340, TRUE),

(8, 'PW-FASH-SHOE-008', 'Handcrafted Tan Leather Derby Shoes', 'Clarks', 8, 'FASHION', 'CK-DRB-TAN-08', 'CK-DERBY',
 'Full-grain burnished tan leather derby shoes with OrthoLite cushioned footbed and flexible TPR outsole.',
 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Clarks','Fabric','Full-Grain Calfskin Leather','Size','UK 7, UK 8, UK 9, UK 10','Colour','Cognac Tan','Fit','Standard D Width','Material','Leather Upper with OrthoLite Insole'),
 JSON_ARRAY('UK 7','UK 8','UK 9','UK 10'), JSON_ARRAY('Cognac Tan','Espresso Brown'),
 'Full-Grain Leather Upper, TPR Sole', 4.60, 760, TRUE),

(9, 'PW-FASH-SNK-009', 'Air Zoom Pegasus Lifestyle Sneakers', 'Nike', 9, 'FASHION', 'NK-PEG-41-WHT', 'NK-PEGASUS-41',
 'Responsive dual Air Zoom cushioned sneakers engineered with breathable engineered mesh and waffle rubber traction.',
 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Nike','Fabric','Engineered Flymesh & ReactX Foam','Size','UK 7, UK 8, UK 9, UK 10, UK 11','Colour','Crimson / White','Fit','True to Size Athletic Fit','Material','Breathable Mesh Upper + Rubber Outsole'),
 JSON_ARRAY('UK 7','UK 8','UK 9','UK 10','UK 11'), JSON_ARRAY('Crimson / White','Pure Platinum','Triple Black'),
 'Engineered Mesh & ReactX Foam', 4.78, 5420, TRUE),

(10, 'PW-FASH-WTCH-010', 'Minimalist Chronograph Stainless Watch', 'Fossil', 10, 'FASHION', 'FS-CHR-42-SLV', 'FS-NEUTRA',
 '42mm brushed stainless steel chronograph timepiece with sapphire-coated mineral crystal and quick-release leather strap.',
 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Fossil','Fabric','316L Stainless Steel & Genuine Leather Strap','Size','42mm Case','Colour','Silver Dial / Brown Strap','Fit','Adjustable Strap (160-210mm)','Material','Mineral Glass + 5 ATM Water Resistance'),
 JSON_ARRAY('42mm'), JSON_ARRAY('Silver / Brown','Midnight Blue'),
 '316L Stainless Steel & Genuine Leather', 4.52, 1680, TRUE),

(11, 'PW-FASH-ACC-011', 'Minimalist Everyday Laptop Backpack 22L', 'Tommy Hilfiger', 11, 'FASHION', 'TH-BPK-22L-NVY', 'TH-COMMUTER',
 'Water-repellent ballistic nylon commuter backpack with padded 16-inch laptop sleeve and hidden anti-theft pocket.',
 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Tommy Hilfiger','Fabric','100% Water-Repellent Ballistic Nylon','Size','22 Litres (46 x 30 x 15 cm)','Colour','Deep Navy','Fit','Ergonomic Padded Straps','Material','Recycled Polyester Lining & YKK Zippers'),
 JSON_ARRAY('22L'), JSON_ARRAY('Deep Navy','Matte Black'),
 'Ballistic Nylon & Recycled Polyester', 4.48, 920, TRUE),

(12, 'PW-ELEC-PHN-012', 'Galaxy S25 Ultra 5G (256GB)', 'Samsung', 12, 'ELECTRONICS', 'SM-S938B-256', 'SAMSUNG-S25U',
 'Flagship AI smartphone with 6.9-inch QHD+ Dynamic AMOLED 2X 120Hz display, Snapdragon 8 Elite, 200MP quad camera, and integrated S Pen.',
 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Samsung','Processor','Snapdragon 8 Elite for Galaxy (3nm)','RAM','12 GB LPDDR5X','Storage','256 GB UFS 4.0','Display','6.9" QHD+ Dynamic AMOLED 2X, 120Hz','Battery','5000 mAh, 45W Fast Charging','Warranty','1 Year Manufacturer Warranty','Camera','200MP Main + 50MP Ultrawide + Dual Telephoto'),
 JSON_ARRAY('256GB','512GB'), JSON_ARRAY('Titanium Violet','Titanium Black','Titanium Silver'),
 'Grade 5 Titanium Frame + Gorilla Armor 2', 4.82, 4890, TRUE),

(13, 'PW-ELEC-LAP-013', 'MacBook Air 13-inch M4 (16GB / 512GB)', 'Apple', 13, 'ELECTRONICS', 'MBA-M4-13-512', 'APPLE-MBA-M4',
 'Featherlight fanless aluminum laptop powered by Apple M4 10-core CPU, Liquid Retina display, MagSafe 3, and up to 18-hour battery life.',
 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Apple','Processor','Apple M4 (10-Core CPU, 10-Core GPU)','RAM','16 GB Unified Memory','Storage','512 GB NVMe SSD','Display','13.6" Liquid Retina (2560x1664, 500 nits)','Battery','Up to 18 Hours Wireless Web','Warranty','1 Year Apple Limited Warranty','Weight','1.24 kg'),
 JSON_ARRAY('16GB / 256GB','16GB / 512GB'), JSON_ARRAY('Midnight','Starlight','Sky Blue'),
 '100% Recycled Aluminum Unibody', 4.89, 3670, TRUE),

(14, 'PW-ELEC-HDP-014', 'WH-1000XM5 Wireless ANC Headphones', 'Sony', 14, 'ELECTRONICS', 'SONY-WH1000XM5', 'SONY-XM5',
 'Industry-leading noise cancelling wireless headphones with 8 microphones, Auto NC Optimizer, LDAC Hi-Res audio, and 30-hour battery.',
 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Sony','Processor','Integrated Processor V1 + QN1 NC Chip','RAM','N/A (Bluetooth 5.2 Multipoint)','Storage','N/A','Display','Touch Capacitive Earcup Controls','Battery','30 Hours ANC On (USB-C PD Quick Charge)','Warranty','1 Year Sony India Warranty','Drivers','30mm Carbon Fiber Composite Drivers'),
 JSON_ARRAY('Standard'), JSON_ARRAY('Silver','Midnight Blue','Black'),
 'Soft Fit Synthetic Leather & Recycled ABS', 4.75, 6210, TRUE),

(15, 'PW-ELEC-EAR-015', 'AirPods Pro (2nd Gen USB-C)', 'Apple', 15, 'ELECTRONICS', 'APP-2-USBC', 'APPLE-AIRPODS-PRO2',
 'Active Noise Cancellation earbuds powered by H2 chip, Adaptive Audio, Personalized Spatial Audio, and MagSafe USB-C charging case.',
 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Apple','Processor','Apple H2 Headphone Chip','RAM','N/A (Bluetooth 5.3)','Storage','N/A','Display','LED Charging Status Indicator','Battery','6 Hours Listening (30 Hours with Case)','Warranty','1 Year Apple Warranty','Resistance','IP54 Dust, Sweat & Water Resistant'),
 JSON_ARRAY('One Size (XS/S/M/L Tips)'), JSON_ARRAY('White'),
 'Acoustic Polymer & Silicone Ear Tips', 4.81, 8950, TRUE),

(16, 'PW-ELEC-SWT-016', 'Watch Series 10 GPS 46mm', 'Apple', 16, 'ELECTRONICS', 'AWS10-46-AL', 'APPLE-WATCH-S10',
 'Thinnest Apple Watch ever with wide-angle OLED display, S10 SiP, ECG, sleep apnea alerts, depth gauge, and fast 30-min 80% charge.',
 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Apple','Processor','Apple S10 SiP Dual-Core','RAM','N/A','Storage','64 GB Internal Storage','Display','46mm Wide-Angle LTPO3 OLED Always-On','Battery','Up to 18 Hours (36h Low Power Mode)','Warranty','1 Year Apple Warranty','Water Resistance','50m Swimproof (WR50)'),
 JSON_ARRAY('42mm','46mm'), JSON_ARRAY('Jet Black','Silver Aluminum','Rose Gold'),
 'Recycled Aluminum Case & Ion-X Glass', 4.74, 2310, TRUE),

(17, 'PW-ELEC-TAB-017', 'iPad Air 11-inch M3 Wi-Fi (128GB)', 'Apple', 17, 'ELECTRONICS', 'IPAD-AIR-M3-128', 'APPLE-IPAD-AIR-M3',
 'Versatile Liquid Retina tablet powered by Apple M3 chip with Apple Pencil Pro support, landscape 12MP Ultra Wide camera, and Wi-Fi 6E.',
 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Apple','Processor','Apple M3 (8-Core CPU, 9-Core GPU)','RAM','8 GB','Storage','128 GB','Display','11" Liquid Retina IPS (2360x1640, P3 Wide Color)','Battery','Up to 10 Hours Web/Video','Warranty','1 Year Apple Warranty','Connectivity','Wi-Fi 6E, USB-C 10Gbps'),
 JSON_ARRAY('128GB','256GB'), JSON_ARRAY('Purple','Starlight','Space Grey'),
 'Recycled Aluminum Enclosure', 4.79, 1840, TRUE),

(18, 'PW-ELEC-MON-018', 'UltraSharp 27" 4K USB-C Hub Monitor', 'Dell', 18, 'ELECTRONICS', 'DELL-U2723QE', 'DELL-U2723QE',
 '27-inch 4K UHD IPS Black monitor delivering 2000:1 contrast ratio, 98% DCI-P3 colour accuracy, and 90W USB-C Power Delivery hub.',
 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Dell','Processor','Built-in KVM & MST Display Hub','RAM','N/A','Storage','N/A','Display','27" 4K UHD (3840x2160) IPS Black, 60Hz, 400 nits','Battery','AC Powered (90W USB-C PD Output)','Warranty','3 Years Dell Advanced Exchange Warranty','Ports','HDMI 2.0, DP 1.4, RJ45 Ethernet, 5x USB-A, 2x USB-C'),
 JSON_ARRAY('27-inch'), JSON_ARRAY('Platinum Silver'),
 'Recycled Plastics & Aluminum Stand', 4.72, 1450, TRUE),

(19, 'PW-ELEC-KEY-019', 'MX Mechanical Wireless Illuminated Keyboard', 'Logitech', 19, 'ELECTRONICS', 'LOGI-MX-MECH-TAC', 'LOGI-MX-MECH',
 'Low-profile tactile mechanical keyboard with smart backlighting, dual Bluetooth/Logi Bolt multi-device switching, and aluminum top case.',
 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Logitech','Processor','Kailh Low-Profile Tactile Quiet Switches','RAM','N/A (3-Device Easy-Switch Memory)','Storage','N/A','Display','Proximity-Sensing Smart White Backlighting','Battery','Up to 15 Days Backlit / 10 Months Off (USB-C)','Warranty','1 Year Logitech Hardware Warranty','Compatibility','Windows, macOS, Linux, iPadOS'),
 JSON_ARRAY('Full Size','Mini 75%'), JSON_ARRAY('Graphite'),
 'Anodized Aluminum Top Plate', 4.68, 2190, TRUE),

(20, 'PW-ELEC-MSE-020', 'MX Master 3S Performance Wireless Mouse', 'Logitech', 20, 'ELECTRONICS', 'LOGI-MXM3S-GRP', 'LOGI-MX-MASTER3S',
 'Flagship ergonomic productivity mouse with 8000 DPI track-on-glass sensor, quiet tactile clicks, and MagSpeed electromagnetic scroll wheel.',
 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Logitech','Processor','Darkfield 8000 DPI Optical Sensor','RAM','N/A (3-Host Flow Pairing)','Storage','N/A','Display','LED Battery & Channel Indicators','Battery','Up to 70 Days on Full Charge (USB-C)','Warranty','1 Year Logitech Warranty','Scroll Wheel','MagSpeed Steel Electromagnetic'),
 JSON_ARRAY('Right-Handed'), JSON_ARRAY('Graphite','Pale Grey'),
 'Sculpted Matte Polymer & Steel Wheel', 4.85, 7340, TRUE),

(21, 'PW-ELEC-CAM-021', 'Alpha ZV-E10 II Mirrorless Vlog Camera', 'Sony', 21, 'ELECTRONICS', 'SONY-ZVE10M2-KIT', 'SONY-ZVE10-II',
 '26MP APS-C Exmor R CMOS mirrorless camera with 4K 60p 10-bit 4:2:2 recording, real-time Eye AF, and 16-50mm OSS II power zoom kit lens.',
 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Sony','Processor','BIONZ XR Image Processing Engine','RAM','N/A','Storage','UHS-II SDXC Slot','Display','3.0" Vari-Angle Touch LCD (1.03M dots)','Battery','NP-FZ100 (Up to 610 shots / 130 min 4K)','Warranty','2 Years Sony India Warranty','Sensor','26.0MP APS-C Exmor R CMOS'),
 JSON_ARRAY('16-50mm Kit'), JSON_ARRAY('Black','White'),
 'Magnesium-Reinforced Composite Body', 4.71, 840, TRUE),

(22, 'PW-ELEC-CACC-022', 'T7 Shield 1TB Rugged Portable NVMe SSD', 'Samsung', 22, 'ELECTRONICS', 'MU-PE1T0S-WW', 'SAMSUNG-T7-SHIELD',
 'IP65 water and dust resistant external USB 3.2 Gen 2 portable SSD delivering up to 1050 MB/s read speeds with 3-meter drop protection.',
 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
 JSON_ARRAY('https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80'),
 JSON_OBJECT('Brand','Samsung','Processor','Samsung Pablo NVMe Controller','RAM','N/A','Storage','1 TB V-NAND Flash','Display','Blue Activity LED','Battery','USB Bus Powered (USB-C 10Gbps)','Warranty','3 Years Limited Warranty','Protection','IP65 Dust/Water + AES 256-bit Encryption'),
 JSON_ARRAY('1TB','2TB'), JSON_ARRAY('Beige','Black','Blue'),
 'Elastomer Rubberized Aluminum Core', 4.77, 4560, TRUE)
ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description), image_url = VALUES(image_url);

-- ============================================================
-- 3. RETAILERS & SAMPLE LISTINGS (pricewise_retailers)
-- ============================================================
USE pricewise_retailers;

INSERT INTO retailers (id, code, retailer_name, website_url, logo_text, supported_category, integration_status, data_source_label, avg_latency_ms) VALUES
(1, 'AMAZON_FASHION', 'Amazon Fashion', 'https://www.amazon.in/fashion', 'amazon fashion', 'FASHION', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 42),
(2, 'MYNTRA', 'Myntra', 'https://www.myntra.com', 'Myntra', 'FASHION', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 38),
(3, 'AJIO', 'AJIO', 'https://www.ajio.com', 'AJIO', 'FASHION', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 48),
(4, 'FLIPKART', 'Flipkart', 'https://www.flipkart.com', 'Flipkart', 'BOTH', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 35),
(5, 'MEESHO', 'Meesho', 'https://www.meesho.com', 'meesho', 'FASHION', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 52),
(6, 'TATA_CLIQ', 'Tata CLiQ', 'https://www.tatacliq.com', 'TATA CLiQ', 'BOTH', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 55),
(7, 'HM', 'H&M', 'https://www2.hm.com/en_in', 'H&M', 'FASHION', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 60),
(8, 'SHOPPERS_STOP', 'Shoppers Stop', 'https://www.shoppersstop.com', 'Shoppers Stop', 'FASHION', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 64),
(9, 'AMAZON', 'Amazon', 'https://www.amazon.in', 'amazon.in', 'ELECTRONICS', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 40),
(10, 'CROMA', 'Croma', 'https://www.croma.com', 'croma', 'ELECTRONICS', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 46),
(11, 'RELIANCE_DIGITAL', 'Reliance Digital', 'https://www.reliancedigital.in', 'Reliance Digital', 'ELECTRONICS', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 50),
(12, 'VIJAY_SALES', 'Vijay Sales', 'https://www.vijaysales.com', 'VIJAY SALES', 'ELECTRONICS', 'ACTIVE_MOCK', 'Sample / Mock Retailer Feed', 58)
ON DUPLICATE KEY UPDATE retailer_name = VALUES(retailer_name), integration_status = VALUES(integration_status);

-- Product Listings (clearly marked is_mock_data = TRUE)
-- Product 1: Men's Black Hoodie (across 6 Fashion retailers!)
INSERT INTO product_listings (product_id, product_sku, retailer_id, retailer_product_id, matched_brand, matched_model, size, colour, variant, price, original_price, discount_percentage, rating, review_count, delivery_charge, estimated_delivery, return_policy, in_stock, purchase_url, is_mock_data) VALUES
(1, 'PW-FASH-HOOD-001', 1, 'AMZF-UT-HD400-BLK', 'UrbanThread', 'UT-HD-BLK-400', 'L', 'Jet Black', '400 GSM Fleece', 1399.00, 2499.00, 44.02, 4.60, 1120, 0.00, 'Tomorrow by 9 PM', '10-day easy return & exchange', TRUE, 'https://www.amazon.in/dp/SAMPLE-UT-HD400', TRUE),
(1, 'PW-FASH-HOOD-001', 2, 'MYN-UT-HD400-BLK', 'UrbanThread', 'UT-HD-BLK-400', 'L', 'Jet Black', '400 GSM Fleece', 1249.00, 2499.00, 50.02, 4.70, 890, 0.00, '2-3 business days', '14-day hassle-free return', TRUE, 'https://www.myntra.com/hoodies/urbanthread/SAMPLE-HD400', TRUE),
(1, 'PW-FASH-HOOD-001', 3, 'AJIO-UT-HD400-BLK', 'UrbanThread', 'UT-HD-BLK-400', 'L', 'Jet Black', '400 GSM Fleece', 1299.00, 2499.00, 48.02, 4.50, 430, 49.00, '3-4 business days', '15-day return policy', TRUE, 'https://www.ajio.com/p/SAMPLE-UT-HD400', TRUE),
(1, 'PW-FASH-HOOD-001', 4, 'FK-UT-HD400-BLK', 'UrbanThread', 'UT-HD-BLK-400', 'L', 'Jet Black', '400 GSM Fleece', 1349.00, 2499.00, 46.02, 4.45, 510, 40.00, '2 days', '10-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-UT-HD400', TRUE),
(1, 'PW-FASH-HOOD-001', 5, 'MSH-UT-HD400-BLK', 'UrbanThread', 'UT-HD-BLK-400', 'L', 'Jet Black', '400 GSM Fleece', 1199.00, 2499.00, 52.02, 4.20, 210, 65.00, '4-5 business days', '7-day return policy', TRUE, 'https://www.meesho.com/s/p/SAMPLE-UT-HD400', TRUE),
(1, 'PW-FASH-HOOD-001', 6, 'TCLIQ-UT-HD400-BLK', 'UrbanThread', 'UT-HD-BLK-400', 'L', 'Jet Black', '400 GSM Fleece', 1499.00, 2499.00, 40.02, 4.65, 180, 0.00, '3 business days', '15-day return', TRUE, 'https://www.tatacliq.com/p/SAMPLE-UT-HD400', TRUE),

-- Product 2: Essential Supima Crew Neck T-Shirt
(2, 'PW-FASH-TSH-002', 2, 'MYN-MC-SUP02', 'ModaCraft', 'MC-TS-SUP-02', 'M', 'Cloud White', '200 GSM Supima', 799.00, 1299.00, 38.49, 4.55, 840, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/tshirts/modacraft/SAMPLE-SUP02', TRUE),
(2, 'PW-FASH-TSH-002', 1, 'AMZF-MC-SUP02', 'ModaCraft', 'MC-TS-SUP-02', 'M', 'Cloud White', '200 GSM Supima', 849.00, 1299.00, 34.64, 4.50, 620, 0.00, 'Tomorrow', '10-day return', TRUE, 'https://www.amazon.in/dp/SAMPLE-MC-SUP02', TRUE),
(2, 'PW-FASH-TSH-002', 3, 'AJIO-MC-SUP02', 'ModaCraft', 'MC-TS-SUP-02', 'M', 'Cloud White', '200 GSM Supima', 749.00, 1299.00, 42.34, 4.45, 310, 0.00, '3 days', '15-day return', TRUE, 'https://www.ajio.com/p/SAMPLE-MC-SUP02', TRUE),
(2, 'PW-FASH-TSH-002', 4, 'FK-MC-SUP02', 'ModaCraft', 'MC-TS-SUP-02', 'M', 'Cloud White', '200 GSM Supima', 829.00, 1299.00, 36.18, 4.40, 180, 40.00, '3-4 days', '10-day return', TRUE, 'https://www.flipkart.com/p/SAMPLE-MC-SUP02', TRUE),

-- Product 3: Tailored Oxford Button-Down Shirt
(3, 'PW-FASH-SHIRT-003', 8, 'SS-LP-OXF10', 'Louis Philippe', 'LP-OXF-BLU-10', '40', 'Sky Blue', 'Slim Fit', 1899.00, 2799.00, 32.15, 4.50, 340, 0.00, '2-3 days', '14-day store/online return', TRUE, 'https://www.shoppersstop.com/p/SAMPLE-LP-OXF10', TRUE),
(3, 'PW-FASH-SHIRT-003', 2, 'MYN-LP-OXF10', 'Louis Philippe', 'LP-OXF-BLU-10', '40', 'Sky Blue', 'Slim Fit', 1749.00, 2799.00, 37.51, 4.45, 510, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/shirts/SAMPLE-LP-OXF10', TRUE),
(3, 'PW-FASH-SHIRT-003', 6, 'TCLIQ-LP-OXF10', 'Louis Philippe', 'LP-OXF-BLU-10', '40', 'Sky Blue', 'Slim Fit', 1799.00, 2799.00, 35.73, 4.40, 270, 0.00, '3 days', '15-day return', TRUE, 'https://www.tatacliq.com/p/SAMPLE-LP-OXF10', TRUE),

-- Product 4: Classic Indigo Denim Trucker Jacket
(4, 'PW-FASH-JACK-004', 1, 'AMZF-LV-TRK723', 'Levi''s', 'LV-TRK-IND-723', 'L', 'Deep Indigo', 'Classic Trucker', 3599.00, 4999.00, 28.01, 4.72, 1290, 0.00, 'Tomorrow', '10-day return', TRUE, 'https://www.amazon.in/dp/SAMPLE-LV-TRK723', TRUE),
(4, 'PW-FASH-JACK-004', 2, 'MYN-LV-TRK723', 'Levi''s', 'LV-TRK-IND-723', 'L', 'Deep Indigo', 'Classic Trucker', 3399.00, 4999.00, 32.01, 4.75, 1020, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/jackets/SAMPLE-LV-TRK723', TRUE),
(4, 'PW-FASH-JACK-004', 3, 'AJIO-LV-TRK723', 'Levi''s', 'LV-TRK-IND-723', 'L', 'Deep Indigo', 'Classic Trucker', 3499.00, 4999.00, 30.01, 4.65, 540, 0.00, '3 days', '15-day return', TRUE, 'https://www.ajio.com/p/SAMPLE-LV-TRK723', TRUE),
(4, 'PW-FASH-JACK-004', 8, 'SS-LV-TRK723', 'Levi''s', 'LV-TRK-IND-723', 'L', 'Deep Indigo', 'Classic Trucker', 3749.00, 4999.00, 25.01, 4.68, 360, 0.00, '3-4 days', '14-day return', TRUE, 'https://www.shoppersstop.com/p/SAMPLE-LV-TRK723', TRUE),

-- Product 5: 511 Slim Fit Stretch Jeans
(5, 'PW-FASH-JEAN-005', 2, 'MYN-LV-511', 'Levi''s', 'LV-511-SLM-05', '32', 'Dark Stonewash', 'Slim Stretch', 2199.00, 3599.00, 38.90, 4.60, 1840, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/jeans/SAMPLE-LV-511', TRUE),
(5, 'PW-FASH-JEAN-005', 1, 'AMZF-LV-511', 'Levi''s', 'LV-511-SLM-05', '32', 'Dark Stonewash', 'Slim Stretch', 2299.00, 3599.00, 36.12, 4.55, 1520, 0.00, 'Tomorrow', '10-day return', TRUE, 'https://www.amazon.in/dp/SAMPLE-LV-511', TRUE),
(5, 'PW-FASH-JEAN-005', 4, 'FK-LV-511', 'Levi''s', 'LV-511-SLM-05', '32', 'Dark Stonewash', 'Slim Stretch', 2149.00, 3599.00, 40.29, 4.50, 760, 0.00, '2 days', '10-day return', TRUE, 'https://www.flipkart.com/p/SAMPLE-LV-511', TRUE),

-- Product 6: Flex Stretch Tapered Chinos
(6, 'PW-FASH-TROU-006', 7, 'HM-CHN-06', 'H&M', 'HM-CHN-KHK-06', '32', 'Warm Sand Khaki', 'Tapered', 1499.00, 1999.00, 25.01, 4.40, 520, 0.00, '3 days', '15-day return', TRUE, 'https://www2.hm.com/en_in/productpage.SAMPLE-06.html', TRUE),
(6, 'PW-FASH-TROU-006', 2, 'MYN-HM-CHN06', 'H&M', 'HM-CHN-KHK-06', '32', 'Warm Sand Khaki', 'Tapered', 1399.00, 1999.00, 30.02, 4.35, 370, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/trousers/SAMPLE-HM-06', TRUE),

-- Product 7: Floral Pleated Midi Wrap Dress
(7, 'PW-FASH-DRESS-007', 2, 'MYN-ZS-DRS07', 'Zara Studio', 'ZS-DRS-LAV-07', 'M', 'Soft Lavender Print', 'Midi Wrap', 2699.00, 3999.00, 32.51, 4.65, 680, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/dresses/SAMPLE-ZS-07', TRUE),
(7, 'PW-FASH-DRESS-007', 3, 'AJIO-ZS-DRS07', 'Zara Studio', 'ZS-DRS-LAV-07', 'M', 'Soft Lavender Print', 'Midi Wrap', 2549.00, 3999.00, 36.26, 4.60, 410, 0.00, '3 days', '15-day return', TRUE, 'https://www.ajio.com/p/SAMPLE-ZS-07', TRUE),
(7, 'PW-FASH-DRESS-007', 6, 'TCLIQ-ZS-DRS07', 'Zara Studio', 'ZS-DRS-LAV-07', 'M', 'Soft Lavender Print', 'Midi Wrap', 2799.00, 3999.00, 30.01, 4.70, 250, 0.00, '3 days', '15-day return', TRUE, 'https://www.tatacliq.com/p/SAMPLE-ZS-07', TRUE),

-- Product 8: Handcrafted Tan Leather Derby Shoes
(8, 'PW-FASH-SHOE-008', 1, 'AMZF-CK-DRB08', 'Clarks', 'CK-DRB-TAN-08', 'UK 9', 'Cognac Tan', 'Leather Derby', 4299.00, 6999.00, 38.58, 4.60, 380, 0.00, '2 days', '10-day return', TRUE, 'https://www.amazon.in/dp/SAMPLE-CK-DRB08', TRUE),
(8, 'PW-FASH-SHOE-008', 6, 'TCLIQ-CK-DRB08', 'Clarks', 'CK-DRB-TAN-08', 'UK 9', 'Cognac Tan', 'Leather Derby', 4099.00, 6999.00, 41.43, 4.62, 220, 0.00, '3 days', '15-day return', TRUE, 'https://www.tatacliq.com/p/SAMPLE-CK-DRB08', TRUE),
(8, 'PW-FASH-SHOE-008', 8, 'SS-CK-DRB08', 'Clarks', 'CK-DRB-TAN-08', 'UK 9', 'Cognac Tan', 'Leather Derby', 4499.00, 6999.00, 35.72, 4.55, 160, 0.00, '3-4 days', '14-day return', TRUE, 'https://www.shoppersstop.com/p/SAMPLE-CK-DRB08', TRUE),

-- Product 9: Nike Air Zoom Pegasus Sneakers
(9, 'PW-FASH-SNK-009', 2, 'MYN-NK-PEG41', 'Nike', 'NK-PEG-41-WHT', 'UK 9', 'Crimson / White', 'Pegasus 41', 8995.00, 11895.00, 24.38, 4.80, 2210, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/sports-shoes/SAMPLE-NK-PEG41', TRUE),
(9, 'PW-FASH-SNK-009', 3, 'AJIO-NK-PEG41', 'Nike', 'NK-PEG-41-WHT', 'UK 9', 'Crimson / White', 'Pegasus 41', 8699.00, 11895.00, 26.87, 4.78, 1340, 0.00, '3 days', '15-day return', TRUE, 'https://www.ajio.com/p/SAMPLE-NK-PEG41', TRUE),
(9, 'PW-FASH-SNK-009', 1, 'AMZF-NK-PEG41', 'Nike', 'NK-PEG-41-WHT', 'UK 9', 'Crimson / White', 'Pegasus 41', 9199.00, 11895.00, 22.66, 4.75, 1180, 0.00, 'Tomorrow', '10-day return', TRUE, 'https://www.amazon.in/dp/SAMPLE-NK-PEG41', TRUE),
(9, 'PW-FASH-SNK-009', 4, 'FK-NK-PEG41', 'Nike', 'NK-PEG-41-WHT', 'UK 9', 'Crimson / White', 'Pegasus 41', 8849.00, 11895.00, 25.61, 4.72, 690, 0.00, '2 days', '10-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-NK-PEG41', TRUE),

-- Product 10: Fossil Chronograph Watch
(10, 'PW-FASH-WTCH-010', 1, 'AMZF-FS-CHR42', 'Fossil', 'FS-CHR-42-SLV', '42mm', 'Silver / Brown', 'Chronograph', 7495.00, 11995.00, 37.52, 4.55, 790, 0.00, 'Tomorrow', '10-day return', TRUE, 'https://www.amazon.in/dp/SAMPLE-FS-CHR42', TRUE),
(10, 'PW-FASH-WTCH-010', 2, 'MYN-FS-CHR42', 'Fossil', 'FS-CHR-42-SLV', '42mm', 'Silver / Brown', 'Chronograph', 7195.00, 11995.00, 40.02, 4.50, 520, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/watches/SAMPLE-FS-CHR42', TRUE),
(10, 'PW-FASH-WTCH-010', 8, 'SS-FS-CHR42', 'Fossil', 'FS-CHR-42-SLV', '42mm', 'Silver / Brown', 'Chronograph', 7695.00, 11995.00, 35.85, 4.52, 370, 0.00, '3 days', '14-day return', TRUE, 'https://www.shoppersstop.com/p/SAMPLE-FS-CHR42', TRUE),

-- Product 11: Tommy Hilfiger Backpack
(11, 'PW-FASH-ACC-011', 2, 'MYN-TH-BPK22', 'Tommy Hilfiger', 'TH-BPK-22L-NVY', '22L', 'Deep Navy', 'Laptop 22L', 2599.00, 3999.00, 35.01, 4.50, 440, 0.00, '2 days', '14-day return', TRUE, 'https://www.myntra.com/backpacks/SAMPLE-TH-BPK22', TRUE),
(11, 'PW-FASH-ACC-011', 1, 'AMZF-TH-BPK22', 'Tommy Hilfiger', 'TH-BPK-22L-NVY', '22L', 'Deep Navy', 'Laptop 22L', 2499.00, 3999.00, 37.51, 4.48, 310, 0.00, 'Tomorrow', '10-day return', TRUE, 'https://www.amazon.in/dp/SAMPLE-TH-BPK22', TRUE),
(11, 'PW-FASH-ACC-011', 4, 'FK-TH-BPK22', 'Tommy Hilfiger', 'TH-BPK-22L-NVY', '22L', 'Deep Navy', 'Laptop 22L', 2699.00, 3999.00, 32.51, 4.42, 170, 0.00, '2 days', '10-day return', TRUE, 'https://www.flipkart.com/p/SAMPLE-TH-BPK22', TRUE),

-- Product 12: Samsung Galaxy S25 Ultra 5G (Electronics)
(12, 'PW-ELEC-PHN-012', 9, 'AMZ-S25U-256', 'Samsung', 'SM-S938B-256', '256GB', 'Titanium Violet', '12GB / 256GB', 118999.00, 129999.00, 8.46, 4.84, 1890, 0.00, 'Tomorrow by 11 AM', '7-day service center replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-S25U-256', TRUE),
(12, 'PW-ELEC-PHN-012', 4, 'FK-S25U-256', 'Samsung', 'SM-S938B-256', '256GB', 'Titanium Violet', '12GB / 256GB', 117999.00, 129999.00, 9.23, 4.82, 1420, 0.00, '2 days Open-Box', '7-day brand replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-S25U-256', TRUE),
(12, 'PW-ELEC-PHN-012', 10, 'CROMA-S25U-256', 'Samsung', 'SM-S938B-256', '256GB', 'Titanium Violet', '12GB / 256GB', 119999.00, 129999.00, 7.69, 4.80, 640, 0.00, 'Express 3-hr Store Pickup', '7-day Croma replacement', TRUE, 'https://www.croma.com/p/SAMPLE-S25U-256', TRUE),
(12, 'PW-ELEC-PHN-012', 11, 'RD-S25U-256', 'Samsung', 'SM-S938B-256', '256GB', 'Titanium Violet', '12GB / 256GB', 118499.00, 129999.00, 8.85, 4.79, 530, 0.00, 'Same Day Dispatch', '7-day replacement', TRUE, 'https://www.reliancedigital.in/p/SAMPLE-S25U-256', TRUE),
(12, 'PW-ELEC-PHN-012', 12, 'VS-S25U-256', 'Samsung', 'SM-S938B-256', '256GB', 'Titanium Violet', '12GB / 256GB', 116999.00, 129999.00, 10.00, 4.78, 410, 0.00, '1-2 business days', '7-day brand warranty support', TRUE, 'https://www.vijaysales.com/p/SAMPLE-S25U-256', TRUE),

-- Product 13: MacBook Air 13-inch M4
(13, 'PW-ELEC-LAP-013', 9, 'AMZ-MBAM4-512', 'Apple', 'MBA-M4-13-512', '16GB / 512GB', 'Midnight', 'M4 10-Core', 111900.00, 119900.00, 6.67, 4.90, 1540, 0.00, 'Tomorrow', '7-day Apple service replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-MBAM4-512', TRUE),
(13, 'PW-ELEC-LAP-013', 10, 'CROMA-MBAM4-512', 'Apple', 'MBA-M4-13-512', '16GB / 512GB', 'Midnight', 'M4 10-Core', 109900.00, 119900.00, 8.34, 4.88, 780, 0.00, 'Express Store Pickup', '7-day replacement', TRUE, 'https://www.croma.com/p/SAMPLE-MBAM4-512', TRUE),
(13, 'PW-ELEC-LAP-013', 11, 'RD-MBAM4-512', 'Apple', 'MBA-M4-13-512', '16GB / 512GB', 'Midnight', 'M4 10-Core', 110490.00, 119900.00, 7.85, 4.89, 690, 0.00, '1-2 days', '7-day replacement', TRUE, 'https://www.reliancedigital.in/p/SAMPLE-MBAM4-512', TRUE),
(13, 'PW-ELEC-LAP-013', 4, 'FK-MBAM4-512', 'Apple', 'MBA-M4-13-512', '16GB / 512GB', 'Midnight', 'M4 10-Core', 112490.00, 119900.00, 6.18, 4.87, 660, 0.00, '2 days', '7-day brand replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-MBAM4-512', TRUE),

-- Product 14: Sony WH-1000XM5 Headphones
(14, 'PW-ELEC-HDP-014', 9, 'AMZ-XM5-SLV', 'Sony', 'SONY-WH1000XM5', 'Standard', 'Silver', 'Wireless ANC', 24990.00, 34990.00, 28.58, 4.78, 2890, 0.00, 'Tomorrow', '7-day replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-SONY-XM5', TRUE),
(14, 'PW-ELEC-HDP-014', 4, 'FK-XM5-SLV', 'Sony', 'SONY-WH1000XM5', 'Standard', 'Silver', 'Wireless ANC', 25490.00, 34990.00, 27.15, 4.74, 1520, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-SONY-XM5', TRUE),
(14, 'PW-ELEC-HDP-014', 10, 'CROMA-XM5-SLV', 'Sony', 'SONY-WH1000XM5', 'Standard', 'Silver', 'Wireless ANC', 24490.00, 34990.00, 30.01, 4.76, 980, 0.00, 'Same Day Pickup', '7-day Croma replacement', TRUE, 'https://www.croma.com/p/SAMPLE-SONY-XM5', TRUE),
(14, 'PW-ELEC-HDP-014', 11, 'RD-XM5-SLV', 'Sony', 'SONY-WH1000XM5', 'Standard', 'Silver', 'Wireless ANC', 25990.00, 34990.00, 25.72, 4.72, 820, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.reliancedigital.in/p/SAMPLE-SONY-XM5', TRUE),
(14, 'PW-ELEC-HDP-014', 6, 'TCLIQ-XM5-SLV', 'Sony', 'SONY-WH1000XM5', 'Standard', 'Silver', 'Wireless ANC', 24790.00, 34990.00, 29.15, 4.75, 410, 0.00, '3 days', '7-day replacement', TRUE, 'https://www.tatacliq.com/p/SAMPLE-SONY-XM5', TRUE),

-- Product 15: AirPods Pro 2nd Gen USB-C
(15, 'PW-ELEC-EAR-015', 9, 'AMZ-APP2-USBC', 'Apple', 'APP-2-USBC', 'One Size', 'White', 'USB-C MagSafe', 19900.00, 24900.00, 20.08, 4.82, 4210, 0.00, 'Tomorrow', '7-day replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-APP2', TRUE),
(15, 'PW-ELEC-EAR-015', 4, 'FK-APP2-USBC', 'Apple', 'APP-2-USBC', 'One Size', 'White', 'USB-C MagSafe', 18999.00, 24900.00, 23.70, 4.81, 2890, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-APP2', TRUE),
(15, 'PW-ELEC-EAR-015', 10, 'CROMA-APP2-USBC', 'Apple', 'APP-2-USBC', 'One Size', 'White', 'USB-C MagSafe', 19490.00, 24900.00, 21.73, 4.80, 1120, 0.00, 'Express Pickup', '7-day replacement', TRUE, 'https://www.croma.com/p/SAMPLE-APP2', TRUE),
(15, 'PW-ELEC-EAR-015', 12, 'VS-APP2-USBC', 'Apple', 'APP-2-USBC', 'One Size', 'White', 'USB-C MagSafe', 19290.00, 24900.00, 22.53, 4.79, 730, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.vijaysales.com/p/SAMPLE-APP2', TRUE),

-- Product 16: Apple Watch Series 10
(16, 'PW-ELEC-SWT-016', 9, 'AMZ-AWS10-46', 'Apple', 'AWS10-46-AL', '46mm', 'Jet Black', 'GPS Aluminum', 44900.00, 49900.00, 10.02, 4.75, 1120, 0.00, 'Tomorrow', '7-day replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-AWS10', TRUE),
(16, 'PW-ELEC-SWT-016', 10, 'CROMA-AWS10-46', 'Apple', 'AWS10-46-AL', '46mm', 'Jet Black', 'GPS Aluminum', 43900.00, 49900.00, 12.02, 4.74, 650, 0.00, 'Same Day Pickup', '7-day replacement', TRUE, 'https://www.croma.com/p/SAMPLE-AWS10', TRUE),
(16, 'PW-ELEC-SWT-016', 11, 'RD-AWS10-46', 'Apple', 'AWS10-46-AL', '46mm', 'Jet Black', 'GPS Aluminum', 44490.00, 49900.00, 10.84, 4.72, 540, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.reliancedigital.in/p/SAMPLE-AWS10', TRUE),

-- Product 17: iPad Air 11 M3
(17, 'PW-ELEC-TAB-017', 9, 'AMZ-IPADM3-128', 'Apple', 'IPAD-AIR-M3-128', '128GB', 'Purple', 'Wi-Fi', 55900.00, 59900.00, 6.68, 4.80, 920, 0.00, 'Tomorrow', '7-day replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-IPADM3', TRUE),
(17, 'PW-ELEC-TAB-017', 4, 'FK-IPADM3-128', 'Apple', 'IPAD-AIR-M3-128', '128GB', 'Purple', 'Wi-Fi', 54990.00, 59900.00, 8.20, 4.78, 540, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-IPADM3', TRUE),
(17, 'PW-ELEC-TAB-017', 10, 'CROMA-IPADM3-128', 'Apple', 'IPAD-AIR-M3-128', '128GB', 'Purple', 'Wi-Fi', 56490.00, 59900.00, 5.69, 4.79, 380, 0.00, 'Express Pickup', '7-day replacement', TRUE, 'https://www.croma.com/p/SAMPLE-IPADM3', TRUE),

-- Product 18: Dell UltraSharp 27 4K Monitor
(18, 'PW-ELEC-MON-018', 9, 'AMZ-U2723QE', 'Dell', 'DELL-U2723QE', '27-inch', 'Platinum Silver', '4K IPS Black', 48990.00, 62500.00, 21.62, 4.74, 780, 0.00, '2 days', '10-day replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-U2723QE', TRUE),
(18, 'PW-ELEC-MON-018', 4, 'FK-U2723QE', 'Dell', 'DELL-U2723QE', '27-inch', 'Platinum Silver', '4K IPS Black', 49490.00, 62500.00, 20.82, 4.70, 410, 0.00, '3 days', '10-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-U2723QE', TRUE),
(18, 'PW-ELEC-MON-018', 11, 'RD-U2723QE', 'Dell', 'DELL-U2723QE', '27-inch', 'Platinum Silver', '4K IPS Black', 47990.00, 62500.00, 23.22, 4.72, 260, 0.00, '2-3 days', '7-day replacement', TRUE, 'https://www.reliancedigital.in/p/SAMPLE-U2723QE', TRUE),

-- Product 19: Logitech MX Mechanical Keyboard
(19, 'PW-ELEC-KEY-019', 9, 'AMZ-MXMECH', 'Logitech', 'LOGI-MX-MECH-TAC', 'Full Size', 'Graphite', 'Tactile Quiet', 13995.00, 17495.00, 20.01, 4.70, 1180, 0.00, 'Tomorrow', '7-day replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-MXMECH', TRUE),
(19, 'PW-ELEC-KEY-019', 4, 'FK-MXMECH', 'Logitech', 'LOGI-MX-MECH-TAC', 'Full Size', 'Graphite', 'Tactile Quiet', 13499.00, 17495.00, 22.84, 4.66, 620, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-MXMECH', TRUE),
(19, 'PW-ELEC-KEY-019', 10, 'CROMA-MXMECH', 'Logitech', 'LOGI-MX-MECH-TAC', 'Full Size', 'Graphite', 'Tactile Quiet', 14290.00, 17495.00, 18.32, 4.68, 390, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.croma.com/p/SAMPLE-MXMECH', TRUE),

-- Product 20: Logitech MX Master 3S Mouse
(20, 'PW-ELEC-MSE-020', 9, 'AMZ-MXM3S', 'Logitech', 'LOGI-MXM3S-GRP', 'Right-Handed', 'Graphite', '8000 DPI', 8495.00, 10995.00, 22.74, 4.86, 4210, 0.00, 'Tomorrow', '7-day replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-MXM3S', TRUE),
(20, 'PW-ELEC-MSE-020', 4, 'FK-MXM3S', 'Logitech', 'LOGI-MXM3S-GRP', 'Right-Handed', 'Graphite', '8000 DPI', 8299.00, 10995.00, 24.52, 4.84, 2110, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-MXM3S', TRUE),
(20, 'PW-ELEC-MSE-020', 6, 'TCLIQ-MXM3S', 'Logitech', 'LOGI-MXM3S-GRP', 'Right-Handed', 'Graphite', '8000 DPI', 8695.00, 10995.00, 20.92, 4.82, 1020, 0.00, '3 days', '7-day replacement', TRUE, 'https://www.tatacliq.com/p/SAMPLE-MXM3S', TRUE),

-- Product 21: Sony ZV-E10 II Camera
(21, 'PW-ELEC-CAM-021', 9, 'AMZ-ZVE10M2', 'Sony', 'SONY-ZVE10M2-KIT', '16-50mm Kit', 'Black', 'Body + 16-50mm II', 94990.00, 106990.00, 11.22, 4.72, 460, 0.00, '2 days', '7-day brand replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-ZVE10M2', TRUE),
(21, 'PW-ELEC-CAM-021', 10, 'CROMA-ZVE10M2', 'Sony', 'SONY-ZVE10M2-KIT', '16-50mm Kit', 'Black', 'Body + 16-50mm II', 93990.00, 106990.00, 12.15, 4.70, 220, 0.00, 'Express Pickup', '7-day replacement', TRUE, 'https://www.croma.com/p/SAMPLE-ZVE10M2', TRUE),
(21, 'PW-ELEC-CAM-021', 12, 'VS-ZVE10M2', 'Sony', 'SONY-ZVE10M2-KIT', '16-50mm Kit', 'Black', 'Body + 16-50mm II', 92490.00, 106990.00, 13.55, 4.71, 160, 0.00, '2 days', '7-day brand support', TRUE, 'https://www.vijaysales.com/p/SAMPLE-ZVE10M2', TRUE),

-- Product 22: Samsung T7 Shield 1TB SSD
(22, 'PW-ELEC-CACC-022', 9, 'AMZ-T7SHLD-1TB', 'Samsung', 'MU-PE1T0S-WW', '1TB', 'Black', 'USB 3.2 Gen 2', 8799.00, 12999.00, 32.31, 4.78, 2890, 0.00, 'Tomorrow', '7-day replacement', TRUE, 'https://www.amazon.in/dp/SAMPLE-T7SHLD', TRUE),
(22, 'PW-ELEC-CACC-022', 4, 'FK-T7SHLD-1TB', 'Samsung', 'MU-PE1T0S-WW', '1TB', 'Black', 'USB 3.2 Gen 2', 8599.00, 12999.00, 33.85, 4.76, 1120, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.flipkart.com/p/SAMPLE-T7SHLD', TRUE),
(22, 'PW-ELEC-CACC-022', 11, 'RD-T7SHLD-1TB', 'Samsung', 'MU-PE1T0S-WW', '1TB', 'Black', 'USB 3.2 Gen 2', 8999.00, 12999.00, 30.77, 4.75, 550, 0.00, '2 days', '7-day replacement', TRUE, 'https://www.reliancedigital.in/p/SAMPLE-T7SHLD', TRUE)
ON DUPLICATE KEY UPDATE price = VALUES(price), original_price = VALUES(original_price), discount_percentage = VALUES(discount_percentage);

-- ============================================================
-- 4. DEMONSTRATION PRICE HISTORY (pricewise_history)
-- Clearly flagged with is_sample_data = TRUE
-- ============================================================
USE pricewise_history;

-- Seed multi-horizon sample observations (7d, 30d, 90d, 365d) for Product 1 (Men's Black Hoodie) & top Electronics
INSERT INTO price_history (product_id, product_listing_id, retailer_code, retailer_name, price, original_price, is_sample_data, recorded_at) VALUES
-- Product 1: Men's Black Hoodie (365d -> today)
(1, 2, 'MYNTRA', 'Myntra', 1899.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 350 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1749.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 270 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1599.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 180 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1499.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 85 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1549.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 60 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1399.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 28 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1449.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 20 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1349.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 12 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1299.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 6 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1279.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(1, 2, 'MYNTRA', 'Myntra', 1249.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(1, 1, 'AMAZON_FASHION', 'Amazon Fashion', 1649.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 30 DAY)),
(1, 1, 'AMAZON_FASHION', 'Amazon Fashion', 1499.00, 2499.00, TRUE, DATE_SUB(NOW(), INTERVAL 7 DAY)),
(1, 1, 'AMAZON_FASHION', 'Amazon Fashion', 1399.00, 2499.00, TRUE, NOW()),

-- Product 12: Samsung Galaxy S25 Ultra (listing_id 43 = VIJAY_SALES)
(12, 43, 'VIJAY_SALES', 'Vijay Sales', 129999.00, 129999.00, TRUE, DATE_SUB(NOW(), INTERVAL 330 DAY)),
(12, 43, 'VIJAY_SALES', 'Vijay Sales', 124999.00, 129999.00, TRUE, DATE_SUB(NOW(), INTERVAL 210 DAY)),
(12, 43, 'VIJAY_SALES', 'Vijay Sales', 121999.00, 129999.00, TRUE, DATE_SUB(NOW(), INTERVAL 88 DAY)),
(12, 43, 'VIJAY_SALES', 'Vijay Sales', 119999.00, 129999.00, TRUE, DATE_SUB(NOW(), INTERVAL 27 DAY)),
(12, 43, 'VIJAY_SALES', 'Vijay Sales', 118499.00, 129999.00, TRUE, DATE_SUB(NOW(), INTERVAL 6 DAY)),
(12, 43, 'VIJAY_SALES', 'Vijay Sales', 116999.00, 129999.00, TRUE, DATE_SUB(NOW(), INTERVAL 1 DAY)),

-- Product 13: MacBook Air M4 (listing_id 45 = CROMA)
(13, 45, 'CROMA', 'Croma', 119900.00, 119900.00, TRUE, DATE_SUB(NOW(), INTERVAL 300 DAY)),
(13, 45, 'CROMA', 'Croma', 115900.00, 119900.00, TRUE, DATE_SUB(NOW(), INTERVAL 150 DAY)),
(13, 45, 'CROMA', 'Croma', 113900.00, 119900.00, TRUE, DATE_SUB(NOW(), INTERVAL 80 DAY)),
(13, 45, 'CROMA', 'Croma', 111900.00, 119900.00, TRUE, DATE_SUB(NOW(), INTERVAL 25 DAY)),
(13, 45, 'CROMA', 'Croma', 110900.00, 119900.00, TRUE, DATE_SUB(NOW(), INTERVAL 5 DAY)),
(13, 45, 'CROMA', 'Croma', 109900.00, 119900.00, TRUE, NOW()),

-- Product 14: Sony WH-1000XM5 (listing_id 50 = CROMA)
(14, 50, 'CROMA', 'Croma', 31990.00, 34990.00, TRUE, DATE_SUB(NOW(), INTERVAL 340 DAY)),
(14, 50, 'CROMA', 'Croma', 28990.00, 34990.00, TRUE, DATE_SUB(NOW(), INTERVAL 190 DAY)),
(14, 50, 'CROMA', 'Croma', 26990.00, 34990.00, TRUE, DATE_SUB(NOW(), INTERVAL 75 DAY)),
(14, 50, 'CROMA', 'Croma', 25990.00, 34990.00, TRUE, DATE_SUB(NOW(), INTERVAL 26 DAY)),
(14, 50, 'CROMA', 'Croma', 24990.00, 34990.00, TRUE, DATE_SUB(NOW(), INTERVAL 5 DAY)),
(14, 50, 'CROMA', 'Croma', 24490.00, 34990.00, TRUE, NOW()),

-- Product 9: Nike Pegasus 41 (listing_id 30 = AJIO)
(9, 30, 'AJIO', 'AJIO', 11895.00, 11895.00, TRUE, DATE_SUB(NOW(), INTERVAL 310 DAY)),
(9, 30, 'AJIO', 'AJIO', 10499.00, 11895.00, TRUE, DATE_SUB(NOW(), INTERVAL 120 DAY)),
(9, 30, 'AJIO', 'AJIO', 9499.00, 11895.00, TRUE, DATE_SUB(NOW(), INTERVAL 45 DAY)),
(9, 30, 'AJIO', 'AJIO', 8999.00, 11895.00, TRUE, DATE_SUB(NOW(), INTERVAL 6 DAY)),
(9, 30, 'AJIO', 'AJIO', 8699.00, 11895.00, TRUE, NOW()),

-- Product 15: AirPods Pro 2 (listing_id 54 = FLIPKART)
(15, 54, 'FLIPKART', 'Flipkart', 24900.00, 24900.00, TRUE, DATE_SUB(NOW(), INTERVAL 290 DAY)),
(15, 54, 'FLIPKART', 'Flipkart', 21999.00, 24900.00, TRUE, DATE_SUB(NOW(), INTERVAL 85 DAY)),
(15, 54, 'FLIPKART', 'Flipkart', 19999.00, 24900.00, TRUE, DATE_SUB(NOW(), INTERVAL 22 DAY)),
(15, 54, 'FLIPKART', 'Flipkart', 19499.00, 24900.00, TRUE, DATE_SUB(NOW(), INTERVAL 4 DAY)),
(15, 54, 'FLIPKART', 'Flipkart', 18999.00, 24900.00, TRUE, NOW());

-- Seed baseline 90d, 30d, 7d, current points for all remaining products from their lowest listing
INSERT INTO price_history (product_id, product_listing_id, retailer_code, retailer_name, price, original_price, is_sample_data, recorded_at)
SELECT l.product_id, l.id, r.code, r.retailer_name, ROUND(l.price * 1.12, 2), l.original_price, TRUE, DATE_SUB(NOW(), INTERVAL 90 DAY)
FROM pricewise_retailers.product_listings l
JOIN pricewise_retailers.retailers r ON l.retailer_id = r.id
WHERE l.product_id NOT IN (1, 9, 12, 13, 14, 15)
AND l.id = (SELECT l2.id FROM pricewise_retailers.product_listings l2 WHERE l2.product_id = l.product_id ORDER BY (l2.price + l2.delivery_charge) ASC LIMIT 1);

INSERT INTO price_history (product_id, product_listing_id, retailer_code, retailer_name, price, original_price, is_sample_data, recorded_at)
SELECT l.product_id, l.id, r.code, r.retailer_name, ROUND(l.price * 1.06, 2), l.original_price, TRUE, DATE_SUB(NOW(), INTERVAL 28 DAY)
FROM pricewise_retailers.product_listings l
JOIN pricewise_retailers.retailers r ON l.retailer_id = r.id
WHERE l.product_id NOT IN (1, 9, 12, 13, 14, 15)
AND l.id = (SELECT l2.id FROM pricewise_retailers.product_listings l2 WHERE l2.product_id = l.product_id ORDER BY (l2.price + l2.delivery_charge) ASC LIMIT 1);

INSERT INTO price_history (product_id, product_listing_id, retailer_code, retailer_name, price, original_price, is_sample_data, recorded_at)
SELECT l.product_id, l.id, r.code, r.retailer_name, ROUND(l.price * 1.02, 2), l.original_price, TRUE, DATE_SUB(NOW(), INTERVAL 6 DAY)
FROM pricewise_retailers.product_listings l
JOIN pricewise_retailers.retailers r ON l.retailer_id = r.id
WHERE l.product_id NOT IN (1, 9, 12, 13, 14, 15)
AND l.id = (SELECT l2.id FROM pricewise_retailers.product_listings l2 WHERE l2.product_id = l.product_id ORDER BY (l2.price + l2.delivery_charge) ASC LIMIT 1);

INSERT INTO price_history (product_id, product_listing_id, retailer_code, retailer_name, price, original_price, is_sample_data, recorded_at)
SELECT l.product_id, l.id, r.code, r.retailer_name, l.price, l.original_price, TRUE, NOW()
FROM pricewise_retailers.product_listings l
JOIN pricewise_retailers.retailers r ON l.retailer_id = r.id
WHERE l.product_id NOT IN (1, 9, 12, 13, 14, 15)
AND l.id = (SELECT l2.id FROM pricewise_retailers.product_listings l2 WHERE l2.product_id = l.product_id ORDER BY (l2.price + l2.delivery_charge) ASC LIMIT 1);
