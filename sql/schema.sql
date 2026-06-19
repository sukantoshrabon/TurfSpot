-- SQL Schema for TurfBook Multi-Vendor Football Turf Platform
-- Run this schema in your MySQL client (phpMyAdmin, XAMPP, etc.) to set up TurfBook tables.

CREATE DATABASE IF NOT EXISTS `turfbook` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `turfbook`;

-- 1. ADMInS TABLE (Super Admin)
CREATE TABLE IF NOT EXISTS `admins` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(50) UNIQUE NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. OWNERS TABLE (Multi-Vendor Turf Owners)
CREATE TABLE IF NOT EXISTS `owners` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `username` VARCHAR(50) UNIQUE NOT NULL,
    `password_hash` VARCHAR(255) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `contact` VARCHAR(15) NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. TURFS TABLE (Individual Venues / Pitches)
CREATE TABLE IF NOT EXISTS `turfs` (
    `id` VARCHAR(50) PRIMARY KEY,
    `owner_id` INT NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `location` VARCHAR(150) NOT NULL,
    `map_element_id` VARCHAR(50) NOT NULL, -- Corresponds to interactive ID (alpha, beta, gamma)
    `dimensions` VARCHAR(50) NOT NULL,     -- e.g. '35m x 18m'
    `hourly_rate` INT NOT NULL,            -- Cost per hour in BDT
    `description` TEXT NOT NULL,           -- Description of facilities & turf type
    `amenities` VARCHAR(255) NOT NULL,     -- Comma-separated list e.g., 'HD Floodlights,Dugout,Free Water'
    `venue_group` VARCHAR(50) NOT NULL,     -- 'mirpur' | 'gulshan' | 'dhanmondi'
    FOREIGN KEY (`owner_id`) REFERENCES `owners` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. PERMANENT_BOOKINGS TABLE (Locked Slots e.g., standard academy practices)
CREATE TABLE IF NOT EXISTS `permanent_bookings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `turf_id` VARCHAR(50) NOT NULL,
    `day_of_week` INT NOT NULL,            -- 0 (Sunday) to 6 (Saturday)
    `time_slot` VARCHAR(50) NOT NULL,     -- e.g. '07:00 PM - 08:00 PM'
    `title` VARCHAR(100) NOT NULL,         -- e.g. 'Bashundhara Kings Practice'
    FOREIGN KEY (`turf_id`) REFERENCES `turfs` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. BOOKINGS TABLE (Standard Customer Bookings)
CREATE TABLE IF NOT EXISTS `bookings` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `turf_id` VARCHAR(50) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `phone` VARCHAR(11) NOT NULL,
    `booking_date` DATE NOT NULL,
    `time_slot` VARCHAR(50) NOT NULL,
    `status` ENUM('Pending', 'Confirmed', 'Cancelled') DEFAULT 'Pending',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`turf_id`) REFERENCES `turfs` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ==================== SEED DATA ====================

-- Seed Super Admin (Username: admin, Password: admin123)
-- Hash generated using password_hash('admin123', PASSWORD_DEFAULT)
INSERT INTO `admins` (`id`, `username`, `password_hash`)
VALUES (1, 'admin', '$2y$10$tM2bXnK1Yk3X6Z9Yp4zOLeGj15C9.GqT4EmeT7VmW7o2b3t1W3iKy')
ON DUPLICATE KEY UPDATE `password_hash`=VALUES(`password_hash`);

-- Seed Owners (Passwords are all 'owner123')
-- Hash generated using password_hash('owner123', PASSWORD_DEFAULT)
INSERT INTO `owners` (`id`, `username`, `password_hash`, `name`, `contact`) VALUES
(1, 'mehedi', '$2y$10$0GqS7O68eC.R5pLCH7jIguAnW7rE42n/S00Iiea/wD1T7GzE3fV3i', 'Jubayer Hasan Munna', '01712345678'),
(2, 'kazi', '$2y$10$0GqS7O68eC.R5pLCH7jIguAnW7rE42n/S00Iiea/wD1T7GzE3fV3i', 'Jubayer Hasan Munna', '01811987654'),
(3, 'sadman', '$2y$10$0GqS7O68eC.R5pLCH7jIguAnW7rE42n/S00Iiea/wD1T7GzE3fV3i', 'Tanvirul Islam Tanim', '01944556677')
ON DUPLICATE KEY UPDATE `username`=VALUES(`username`);

-- Seed Turfs for multiple owners/complexes
INSERT INTO `turfs` (`id`, `owner_id`, `name`, `location`, `map_element_id`, `dimensions`, `hourly_rate`, `description`, `amenities`, `venue_group`) VALUES
-- Mirpur SportDome (Owner 1: Mehedi)
('mirpur_alpha', 1, 'Elite Arena A (5-a-side)', 'Sector 10, Mirpur, Dhaka', 'alpha', '35m x 18m', 1200, 'Premium Portuguese imported monofilament grass, professional night pitch floodlights.', 'HD Floodlights,Comfort Dugout,Free Water Station', 'mirpur'),
('mirpur_beta', 1, 'Champions Pitch B (7-a-side)', 'Sector 10, Mirpur, Dhaka', 'beta', '50m x 30m', 1800, 'Spacious FIFA-standard turf design with deep shockpad buffers & high security perimeter.', 'FIFA-grade Turf,High-density Nets,Warm-up Zone,VIP Dugout', 'mirpur'),
('mirpur_gamma', 1, 'Veloce Dome C (5-a-side)', 'Sector 10, Mirpur, Dhaka', 'gamma', '32m x 16m', 1100, 'Fully enclosed rainproof pavilion dome. Perfect draft-controlled air ventilation technology.', 'Fully Covered Dome,Anti-Friction Surface,Perimeter Nets', 'mirpur'),

-- Gulshan Arena House (Owner 2: Kazi)
('gulshan_alpha', 2, 'Pinnacle Pitch X (5-a-side)', 'Road 11, Gulshan-2, Dhaka', 'alpha', '36m x 19m', 1400, 'Ultra-thick Spanish synthetic fiber carpet, premium border railings, perfect ball rebound surface.', 'LED Light Rings,Player Dugouts,Cold Water Dispenser', 'gulshan'),
('gulshan_beta', 2, 'Grand Turf Y (7-a-side)', 'Road 11, Gulshan-2, Dhaka', 'beta', '52m x 32m', 2000, 'World-class lush hybrid turf, customized spectator seating gallery, media & broadcast ready.', 'Professional Hybrid Turf,VIP Gallery Seats,Player Locker Locks,Electronic Scoreboard', 'gulshan'),
('gulshan_gamma', 2, 'Aero Dome Z (5-a-side)', 'Road 11, Gulshan-2, Dhaka', 'gamma', '34m x 17m', 1300, 'Modern climate-regulated air-dome pitch, completely wind-resistant and sun-glare free.', 'Weatherproof Dome Shell,Non-Slippery Backing,Safety Sideline Nets', 'gulshan'),

-- Dhanmondi Futsal Center (Owner 3: Sadman)
('dhanmondi_alpha', 3, 'Strikers Field 1 (5-a-side)', 'Road 27 (Old), Dhanmondi, Dhaka', 'alpha', '34m x 17m', 1150, 'High-density soft padded grass. Perfect for fast passing game layouts and casual weekly play.', 'Anti-Injury Padded Turf,Standard Floodlights,Mineral Water Barrel', 'dhanmondi'),
('dhanmondi_beta', 3, 'Legends Field 2 (7-a-side)', 'Road 27 (Old), Dhanmondi, Dhaka', 'beta', '48m x 28m', 1750, 'Perfect deep rebound netting surrounding, heavy stadium-grade lights, and spacious team benches.', 'Heavy Stadium Floodlights,Spacious Benches,Perimeter Fence Shield', 'dhanmondi'),
('dhanmondi_gamma', 3, 'Vortex Inside (5-a-side)', 'Road 27 (Old), Dhanmondi, Dhaka', 'gamma', '31m x 15m', 1050, 'Semi-enclosed compact indoor turf. Ideal for tight, creative close-control matches and training drills.', 'Semi-Enclosed Netting,High Ball Netting Roof,Refreshment Station', 'dhanmondi')
ON DUPLICATE KEY UPDATE `name`=VALUES(`name`);

-- Seed Permanent / Long-Term Reserved slots
INSERT INTO `permanent_bookings` (`id`, `turf_id`, `day_of_week`, `time_slot`, `title`) VALUES
(1, 'mirpur_alpha', 5, '07:00 PM - 08:00 PM', 'Bashundhara Kings Youth'),
(2, 'mirpur_beta', 4, '08:00 PM - 09:00 PM', 'Dhaka Futsal League'),
(3, 'mirpur_gamma', 0, '06:00 PM - 07:00 PM', 'Corporate Practice'),
(4, 'gulshan_alpha', 5, '07:00 PM - 08:00 PM', 'Abahani Futsal Academy'),
(5, 'gulshan_beta', 4, '08:00 PM - 09:00 PM', 'BPL Youth Practice Guild'),
(6, 'gulshan_gamma', 0, '06:00 PM - 07:00 PM', 'Standard Chartered Officers'),
(7, 'dhanmondi_alpha', 5, '07:00 PM - 08:00 PM', 'Dhanmondi Boys FC'),
(8, 'dhanmondi_beta', 4, '08:00 PM - 09:00 PM', 'Dhaka Champions Club'),
(9, 'dhanmondi_gamma', 0, '06:00 PM - 07:00 PM', 'Tech Startups League')
ON DUPLICATE KEY UPDATE `title`=VALUES(`title`);

-- Seed initial bookings for demonstration
INSERT INTO `bookings` (`id`, `turf_id`, `name`, `phone`, `booking_date`, `time_slot`, `status`) VALUES
(1, 'mirpur_alpha', 'Sajid Hasan', '01755123456', CURRENT_DATE(), '02:00 PM - 03:00 PM', 'Confirmed'),
(2, 'mirpur_alpha', 'Ishraq Ahmed', '01811987654', CURRENT_DATE(), '07:00 PM - 08:00 PM', 'Pending'),
(3, 'mirpur_beta', 'Fahim Shahriar', '01944556677', CURRENT_DATE(), '09:00 PM - 10:00 PM', 'Pending')
ON DUPLICATE KEY UPDATE `status`=VALUES(`status`);
