# HCC Temple Mobile App - Database Schema

**Project Name**: Hindu Cultural Center Temple Mobile Application  
**Version**: 1.0  
**Date**: 2026-06-10  
**Status**: DRAFT  
**Database**: PostgreSQL / MySQL

---

## 1. Database Overview

### 1.1 Database Name
```
hcc_temple_db
```

### 1.2 Character Set
```
UTF-8 (utf8mb4)
```

### 1.3 Timezone
```
UTC
```

---

## 2. Entity Relationship Diagram (ERD)

```
┌─────────────────┐
│   Users         │
├─────────────────┤
│ id (PK)         │
│ email           │
│ phone           │
│ name            │
│ address         │
│ created_at      │
└────────┬────────┘
         │
         ├──────────────┬──────────────┬──────────────┐
         │              │              │              │
    ┌────▼────────┐ ┌───▼────────┐ ┌──▼───────────┐ ┌──▼────────────┐
    │ Bookings    │ │Donations   │ │Memberships  │ │ Event_Signup  │
    └─────────────┘ └────────────┘ └─────────────┘ └───────────────┘
```

---

## 3. Tables

### 3.1 Users Table

**Purpose**: Store user information for bookings and subscriptions

```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  full_name VARCHAR(200),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(2),
  zip_code VARCHAR(10),
  country VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  
  INDEX idx_email (email),
  INDEX idx_created_at (created_at)
);
```

---

### 3.2 Events Table

**Purpose**: Store temple events and schedules

```sql
CREATE TABLE events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  event_date DATE NOT NULL,
  event_time TIME NOT NULL,
  duration_minutes INT,
  location VARCHAR(255),
  priest_name VARCHAR(100),
  capacity INT DEFAULT 100,
  image_url VARCHAR(500),
  recurring BOOLEAN DEFAULT false,
  recurring_pattern VARCHAR(50),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_date (event_date),
  INDEX idx_category (category),
  INDEX idx_active (is_active)
);
```

---

### 3.3 Programs Table

**Purpose**: Store educational and spiritual programs

```sql
CREATE TABLE programs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100) NOT NULL,
  schedule VARCHAR(255),
  instructor_name VARCHAR(100),
  level VARCHAR(50),
  fee_amount DECIMAL(10, 2),
  fee_description VARCHAR(100),
  capacity INT,
  image_url VARCHAR(500),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_category (category),
  INDEX idx_active (is_active)
);
```

---

### 3.4 Services Table

**Purpose**: Store temple services (Priest booking, Annadaan, Car Pooja, etc.)

```sql
CREATE TABLE services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  icon_name VARCHAR(100),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_category (category)
);
```

---

### 3.5 Bookings Table

**Purpose**: Store priest booking requests

```sql
CREATE TABLE bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  confirmation_code VARCHAR(50) UNIQUE,
  full_name VARCHAR(200) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  service_type VARCHAR(100) NOT NULL,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  details TEXT,
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
  assigned_priest VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  scheduled_at TIMESTAMP NULL,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_email (email),
  INDEX idx_status (status),
  INDEX idx_date (booking_date),
  INDEX idx_confirmation (confirmation_code)
);
```

---

### 3.6 Donations Table

**Purpose**: Store donation records

```sql
CREATE TABLE donations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  amount DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  donor_name VARCHAR(200),
  donor_email VARCHAR(255),
  donor_phone VARCHAR(20),
  message TEXT,
  anonymous BOOLEAN DEFAULT false,
  status ENUM('pending', 'completed', 'failed', 'refunded') DEFAULT 'pending',
  payment_method VARCHAR(50),
  transaction_id VARCHAR(255) UNIQUE,
  receipt_url VARCHAR(500),
  tax_deductible BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_status (status),
  INDEX idx_date (created_at),
  INDEX idx_transaction (transaction_id)
);
```

---

### 3.7 Memberships Table

**Purpose**: Store membership plan definitions

```sql
CREATE TABLE memberships (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  billing_period ENUM('monthly', 'yearly') DEFAULT 'yearly',
  benefits JSON,
  max_family_members INT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_active (is_active)
);
```

---

### 3.8 Subscriptions Table

**Purpose**: Store user membership subscriptions

```sql
CREATE TABLE subscriptions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  membership_id INT NOT NULL,
  status ENUM('active', 'expired', 'cancelled', 'pending_payment') DEFAULT 'pending_payment',
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  auto_renew BOOLEAN DEFAULT true,
  payment_method VARCHAR(50),
  transaction_id VARCHAR(255),
  price_at_purchase DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  cancelled_at TIMESTAMP NULL,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (membership_id) REFERENCES memberships(id),
  INDEX idx_user (user_id),
  INDEX idx_status (status),
  INDEX idx_end_date (end_date)
);
```

---

### 3.9 Event Signups Table

**Purpose**: Store event registrations

```sql
CREATE TABLE event_signups (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  event_id INT NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  status ENUM('registered', 'attended', 'cancelled') DEFAULT 'registered',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
  INDEX idx_event (event_id),
  INDEX idx_status (status),
  UNIQUE KEY unique_signup (user_id, event_id)
);
```

---

### 3.10 Temple Info Table

**Purpose**: Store static temple information

```sql
CREATE TABLE temple_info (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  address TEXT NOT NULL,
  city VARCHAR(100),
  state VARCHAR(2),
  zip_code VARCHAR(10),
  country VARCHAR(100),
  phone VARCHAR(20),
  email VARCHAR(255),
  website VARCHAR(255),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  tax_id VARCHAR(50),
  established_year INT,
  operating_hours JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_temple (id)
);
```

---

### 3.11 Audit Log Table

**Purpose**: Track important actions for audit and compliance

```sql
CREATE TABLE audit_logs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50),
  entity_id INT,
  old_values JSON,
  new_values JSON,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_date (created_at),
  INDEX idx_action (action)
);
```

---

## 4. Sample Data

### 4.1 Insert Temple Info

```sql
INSERT INTO temple_info (
  name, 
  description, 
  address, 
  city, 
  state, 
  zip_code, 
  phone, 
  email, 
  website, 
  latitude, 
  longitude, 
  tax_id, 
  established_year,
  operating_hours
) VALUES (
  'Maa Durga Temple',
  'Hindu Cultural Center of Connecticut',
  '96 Chapel Street',
  'Stratford',
  'CT',
  '06614',
  '(203) 375-9898',
  'contact@hinduculturalcenter.org',
  'https://hinduculturalcenter.org',
  41.2386834,
  -73.112067,
  '04-3752474',
  1995,
  JSON_OBJECT(
    'monday_friday', JSON_OBJECT('open', '08:00', 'close', '12:00, 17:30-20:30'),
    'saturday_sunday', JSON_OBJECT('open', '09:00', 'close', '21:00')
  )
);
```

### 4.2 Insert Membership Plans

```sql
INSERT INTO memberships (name, description, price, billing_period, benefits) VALUES
('Individual', 'Individual membership', 50, 'yearly', 
 JSON_ARRAY('Temple access', 'Event invitations', 'Newsletter')),
('Family', 'Family membership', 100, 'yearly',
 JSON_ARRAY('Temple access for family', 'Event invitations', 'Family parking')),
('Sponsorship', 'Premium sponsorship', 250, 'yearly',
 JSON_ARRAY('Premium access', 'VIP events', 'Recognition', 'Free priest service'));
```

---

## 5. Views (Useful Queries)

### 5.1 Active Memberships View

```sql
CREATE VIEW active_memberships AS
SELECT 
  s.id,
  u.email,
  m.name as membership_type,
  s.start_date,
  s.end_date,
  s.status
FROM subscriptions s
JOIN users u ON s.user_id = u.id
JOIN memberships m ON s.membership_id = m.id
WHERE s.status = 'active' AND s.end_date > CURDATE();
```

### 5.2 Upcoming Events View

```sql
CREATE VIEW upcoming_events AS
SELECT 
  id,
  title,
  event_date,
  event_time,
  location,
  capacity,
  (SELECT COUNT(*) FROM event_signups WHERE event_id = events.id) as registrations
FROM events
WHERE event_date >= CURDATE()
AND is_active = true
ORDER BY event_date, event_time;
```

---

## 6. Indexes Strategy

### 6.1 Primary Indexes (Automatically Created)
- Primary keys on all tables

### 6.2 Foreign Key Indexes (Automatically Created)
- Foreign key columns

### 6.3 Composite Indexes

```sql
CREATE INDEX idx_booking_email_date ON bookings(email, booking_date);
CREATE INDEX idx_donation_date_status ON donations(created_at, status);
CREATE INDEX idx_subscription_user_status ON subscriptions(user_id, status);
```

---

## 7. Constraints

### 7.1 Check Constraints

```sql
ALTER TABLE donations ADD CONSTRAINT chk_positive_amount 
  CHECK (amount > 0);

ALTER TABLE programs ADD CONSTRAINT chk_positive_fee 
  CHECK (fee_amount IS NULL OR fee_amount >= 0);
```

### 7.2 Unique Constraints

- users.email
- donations.transaction_id
- bookings.confirmation_code
- event_signups (user_id, event_id)

---

## 8. Backup & Recovery

### 8.1 Backup Strategy

```bash
# Daily full backup
mysqldump -u root -p hcc_temple_db > /backups/hcc_$(date +%Y%m%d).sql

# Weekly incremental backup
mysqlbinlog /var/log/mysql/mysql-bin.* > /backups/incremental_$(date +%Y%m%d).sql
```

### 8.2 Recovery Commands

```bash
# Restore from backup
mysql -u root -p hcc_temple_db < /backups/hcc_20260610.sql
```

---

## 9. Performance Optimization

### 9.1 Query Optimization

```sql
-- Optimize frequent queries
ANALYZE TABLE bookings;
ANALYZE TABLE donations;
ANALYZE TABLE subscriptions;

-- Enable query cache
SET GLOBAL query_cache_size = 268435456;
SET GLOBAL query_cache_type = ON;
```

### 9.2 Maintenance

```sql
-- Regular optimization
OPTIMIZE TABLE bookings;
OPTIMIZE TABLE donations;
OPTIMIZE TABLE subscriptions;

-- Check table integrity
CHECK TABLE bookings;
CHECK TABLE donations;
```

---

## 10. Security

### 10.1 User Permissions

```sql
-- Create app user
CREATE USER 'hcc_app'@'localhost' IDENTIFIED BY 'secure_password';

-- Grant limited permissions
GRANT SELECT, INSERT, UPDATE ON hcc_temple_db.* TO 'hcc_app'@'localhost';
REVOKE DELETE ON hcc_temple_db.* FROM 'hcc_app'@'localhost';

-- Admin user
GRANT ALL PRIVILEGES ON hcc_temple_db.* TO 'hcc_admin'@'localhost';
```

### 10.2 Encryption

- Passwords hashed with bcrypt
- Sensitive data encrypted with AES-256
- HTTPS for all connections

---

**Document Status**: Draft - Ready for DBA Review

**Next Steps**:
1. DBA review and approval
2. Schema creation in development environment
3. Migration scripts creation
4. Testing with sample data

---

*End of Database Schema Document*
