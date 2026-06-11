-- Create database
CREATE DATABASE bug_report_db;

-- Create user with password
CREATE USER bug_admin WITH PASSWORD 'bug_admin_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE bug_report_db TO bug_admin;
