CREATE DATABASE IF NOT EXISTS cilab_db;
USE cilab_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE about (
    id INT AUTO_INCREMENT PRIMARY KEY,
    content TEXT NOT NULL
);

CREATE TABLE highlights (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    date DATE
);

CREATE TABLE publications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    authors VARCHAR(255) NOT NULL,
    year INT NOT NULL,
    link VARCHAR(255)
);

CREATE TABLE members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(100) NOT NULL,
    bio TEXT,
    image_url VARCHAR(255)
);

CREATE TABLE supervisor (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    bio TEXT,
    contact_email VARCHAR(100),
    image_url VARCHAR(255)
);

CREATE TABLE refresh_tokens (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    token VARCHAR(255) NOT NULL UNIQUE,
    user_agent VARCHAR(255),
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);



INSERT INTO users (username, password_hash) VALUES 
('supervisor', '123');

INSERT INTO about (content) VALUES 
('Welcome to the Computational Intelligence Lab (CiLab). We focus on AI, Machine Learning, and Data Science research.');

INSERT INTO publications (title, authors, year, link) VALUES 
('Industry 4.0: A bibliometric analysis and detailed overview', 'Pranab K. Muhuri, Amit K. Shukla, Ajith Abraham', 2019, 'https://www.sciencedirect.com/science/article/pii/S0952197618302458'),
('Optimizing Neural Networks', 'Jane Smith', 2024, 'https://doi.org/...');

INSERT INTO supervisor (name, bio, contact_email, image_url) VALUES 
('Prof. Pranab K. Muhuri', 'Dr. Pranab K. Muhuri is a professor of computer science at the University of Example. He has over 20 years of experience in the field of computer science and has published over 100 papers in various journals and conferences.', 'abc@sau.int', 'uploads/supervisor.jpg');

