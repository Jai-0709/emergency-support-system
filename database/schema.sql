-- All-in-One Emergency & Community Support System
-- Database Schema

-- Create database
CREATE DATABASE IF NOT EXISTS emergency_support;
USE emergency_support;

-- Table: donors
CREATE TABLE IF NOT EXISTS donors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    blood_group VARCHAR(10) NOT NULL,
    phone VARCHAR(15) NOT NULL UNIQUE,
    area VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    last_donation_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: blood_requests
CREATE TABLE IF NOT EXISTS blood_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    blood_group VARCHAR(10) NOT NULL,
    city VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    urgency ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    status ENUM('pending', 'fulfilled', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: emergency_services
CREATE TABLE IF NOT EXISTS emergency_services (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('hospitals', 'police', 'fire', 'ambulance') NOT NULL,
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: ngo_events
CREATE TABLE IF NOT EXISTS ngo_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    date DATE NOT NULL,
    location VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: event_registrations
CREATE TABLE IF NOT EXISTS event_registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    event_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES ngo_events(id) ON DELETE CASCADE,
    UNIQUE KEY unique_registration (phone, event_id)
);

-- Insert default NGO events
INSERT INTO ngo_events (title, description, date, location) VALUES
('Blood Donation Camp', 'Join us for a life-saving blood donation drive. Every drop counts! Help save lives in your community.', '2026-02-15', 'Community Center, Mumbai'),
('Tree Plantation Drive', 'Be part of the green revolution. Plant trees and contribute to a sustainable future for our planet.', '2026-02-20', 'City Park, Delhi'),
('Free Medical Camp', 'Free health checkups, consultations, and medicines for underprivileged communities. Doctors available.', '2026-02-25', 'NGO Office, Bangalore'),
('Cleanliness Awareness Program', 'Swachh Bharat initiative - Join us in spreading awareness about cleanliness and hygiene in our neighborhoods.', '2026-03-01', 'Town Hall, Pune');

-- Insert sample emergency services
INSERT INTO emergency_services (type, name, address, city, pincode, phone) VALUES
-- Hospitals
('hospitals', 'City General Hospital', '123 MG Road, Andheri', 'Mumbai', '400058', '022-12345678'),
('hospitals', 'Apollo Hospital', '456 Park Street, Malad', 'Mumbai', '400064', '022-23456789'),
('hospitals', 'Max Super Specialty Hospital', '789 Ring Road, Saket', 'Delhi', '110017', '011-34567890'),
('hospitals', 'Fortis Hospital', '321 Outer Ring Road, Marathahalli', 'Bangalore', '560037', '080-45678901'),
('hospitals', 'Ruby Hall Clinic', '654 Pune-Satara Road, Wanowrie', 'Pune', '411040', '020-56789012'),

-- Police Stations
('police', 'Andheri Police Station', '100 SV Road, Andheri West', 'Mumbai', '400058', '022-26301234'),
('police', 'Malad Police Station', '200 Link Road, Malad West', 'Mumbai', '400064', '022-28801234'),
('police', 'Saket Police Station', '300 MB Road, Saket', 'Delhi', '110017', '011-26511234'),
('police', 'Marathahalli Police Station', '400 Outer Ring Road, Marathahalli', 'Bangalore', '560037', '080-25501234'),
('police', 'Wanowrie Police Station', '500 Wanowrie Road, Wanowrie', 'Pune', '411040', '020-26601234'),

-- Fire Stations
('fire', 'Mumbai Fire Brigade - Andheri', '111 Western Express Highway, Andheri', 'Mumbai', '400058', '022-26401111'),
('fire', 'Delhi Fire Service - Saket', '222 Mehrauli Road, Saket', 'Delhi', '110017', '011-26521111'),
('fire', 'Bangalore Fire Station - Marathahalli', '333 HAL Road, Marathahalli', 'Bangalore', '560037', '080-25521111'),
('fire', 'Pune Fire Brigade - Wanowrie', '444 Pune-Satara Road, Wanowrie', 'Pune', '411040', '020-26621111'),

-- Ambulance Services
('ambulance', '108 Emergency Ambulance - Mumbai', 'Available 24/7 across Mumbai', 'Mumbai', '400001', '108'),
('ambulance', '108 Emergency Ambulance - Delhi', 'Available 24/7 across Delhi', 'Delhi', '110001', '108'),
('ambulance', '108 Emergency Ambulance - Bangalore', 'Available 24/7 across Bangalore', 'Bangalore', '560001', '108'),
('ambulance', '108 Emergency Ambulance - Pune', 'Available 24/7 across Pune', 'Pune', '411001', '108'),
('ambulance', 'Ziqitza Healthcare - Mumbai', 'Private ambulance service with ICU facilities', 'Mumbai', '400058', '1298'),

-- CHENNAI Emergency Services

-- Chennai Hospitals
('hospitals', 'Apollo Hospitals Chennai', '21 Greams Lane, Off Greams Road', 'Chennai', '600006', '044-28293333'),
('hospitals', 'MIOT International Hospital', '4/112 Mount Poonamallee Road, Manapakkam', 'Chennai', '600089', '044-42002000'),
('hospitals', 'Fortis Malar Hospital', '52 First Main Road, Gandhi Nagar, Adyar', 'Chennai', '600020', '044-42892222'),
('hospitals', 'Stanley Medical College Hospital', 'Old Jail Road, Royapuram', 'Chennai', '600001', '044-25281351'),
('hospitals', 'Rajiv Gandhi Government General Hospital', 'EVR Periyar Salai, Park Town', 'Chennai', '600003', '044-25305000'),
('hospitals', 'Gleneagles Global Health City', '439 Cheran Nagar, Perumbakkam', 'Chennai', '600100', '044-44777000'),
('hospitals', 'Kauvery Hospital Chennai', 'No.81, TTK Road, Alwarpet', 'Chennai', '600018', '044-40006000'),

-- Chennai Police Stations
('police', 'T. Nagar Police Station', 'Venkatanarayana Road, T. Nagar', 'Chennai', '600017', '044-24341111'),
('police', 'Adyar Police Station', 'Lattice Bridge Road, Adyar', 'Chennai', '600020', '044-24913131'),
('police', 'Anna Nagar Police Station', '3rd Avenue, Anna Nagar West', 'Chennai', '600040', '044-26161111'),
('police', 'Mylapore Police Station', 'Kutchery Road, Mylapore', 'Chennai', '600004', '044-24641111'),
('police', 'Egmore Police Station', 'EVR Periyar Salai, Egmore', 'Chennai', '600008', '044-28191111'),
('police', 'Velachery Police Station', 'Velachery Main Road, Velachery', 'Chennai', '600042', '044-22481111'),

-- Chennai Fire Stations
('fire', 'Chennai Fire Station - Kilpauk', 'Kilpauk Garden Road, Kilpauk', 'Chennai', '600010', '044-26441111'),
('fire', 'Chennai Fire Station - Adyar', 'Lattice Bridge Road, Adyar', 'Chennai', '600020', '044-24911101'),
('fire', 'Chennai Fire Station - Anna Nagar', '2nd Avenue, Anna Nagar', 'Chennai', '600040', '044-26211101'),
('fire', 'Chennai Fire Station - Mylapore', 'Kutchery Road, Mylapore', 'Chennai', '600004', '044-24641101'),
('fire', 'Chennai Fire Station - Egmore', 'Pantheon Road, Egmore', 'Chennai', '600008', '044-28191101'),

-- Chennai Ambulance Services
('ambulance', '108 Emergency Ambulance - Chennai', 'Available 24/7 across Chennai', 'Chennai', '600001', '108'),
('ambulance', 'Apollo Ambulance Service - Chennai', 'Emergency ambulance with ICU facilities', 'Chennai', '600006', '044-28293344'),
('ambulance', 'MIOT Ambulance Service', 'Advanced life support ambulance', 'Chennai', '600089', '044-42002001'),
('ambulance', 'Kauvery Ambulance - Chennai', 'Critical care ambulance service', 'Chennai', '600018', '044-40006001'),
('ambulance', 'Ziqitza Healthcare - Chennai', 'Private ambulance service 24/7', 'Chennai', '600001', '1298');
