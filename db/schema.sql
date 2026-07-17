-- =====================================================================
-- CampusHub - Optional manual schema script
-- =====================================================================
-- NOTE: You do NOT have to run this file. Spring Boot / Hibernate will
-- automatically create every table listed below the first time you
-- start the backend, because application.properties has:
--     spring.jpa.hibernate.ddl-auto=update
--     spring.datasource.url=...createDatabaseIfNotExist=true...
--
-- This script is provided so beginners can:
--   1) See exactly what the database will look like, and/or
--   2) Manually create the schema by hand in MySQL Workbench / CLI
--      if they prefer not to rely on auto-generation.
-- =====================================================================

CREATE DATABASE IF NOT EXISTS campushub_db;
USE campushub_db;

-- Module 1: User Management
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    student_reg_no VARCHAR(255) UNIQUE,
    role VARCHAR(20) NOT NULL DEFAULT 'STUDENT',
    active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at DATETIME NOT NULL
);

-- Module 2: Club Management
CREATE TABLE IF NOT EXISTS clubs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description VARCHAR(1000),
    created_by BIGINT,
    created_at DATETIME NOT NULL,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS club_members (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    club_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    joined_at DATETIME NOT NULL,
    UNIQUE KEY uq_club_user (club_id, user_id),
    FOREIGN KEY (club_id) REFERENCES clubs(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Module 3: Event Management
CREATE TABLE IF NOT EXISTS events (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(2000),
    category VARCHAR(255),
    venue VARCHAR(255),
    event_date DATETIME NOT NULL,
    capacity INT,
    club_id BIGINT,
    created_by BIGINT,
    created_at DATETIME NOT NULL,
    FOREIGN KEY (club_id) REFERENCES clubs(id),
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Module 4: Registration Module
CREATE TABLE IF NOT EXISTS event_registrations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'REGISTERED',
    attended BOOLEAN NOT NULL DEFAULT FALSE,
    registered_at DATETIME NOT NULL,
    UNIQUE KEY uq_event_user (event_id, user_id),
    FOREIGN KEY (event_id) REFERENCES events(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Module 5: Announcement Module
CREATE TABLE IF NOT EXISTS announcements (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content VARCHAR(3000) NOT NULL,
    event_id BIGINT,
    posted_by BIGINT,
    posted_at DATETIME NOT NULL,
    FOREIGN KEY (event_id) REFERENCES events(id),
    FOREIGN KEY (posted_by) REFERENCES users(id)
);

-- Module 6: Feedback & Reports
CREATE TABLE IF NOT EXISTS feedback (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    event_id BIGINT NOT NULL,
    user_id BIGINT NOT NULL,
    rating INT NOT NULL,
    comments VARCHAR(2000),
    submitted_at DATETIME NOT NULL,
    UNIQUE KEY uq_event_feedback_user (event_id, user_id),
    FOREIGN KEY (event_id) REFERENCES events(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- =====================================================================
-- Quick sanity check: list all tables that should now exist
-- =====================================================================
SHOW TABLES;
