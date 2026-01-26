-- Conflicts resolved table (for dashboard stats)
CREATE TABLE IF NOT EXISTS conflicts_resolved (
    id INT AUTO_INCREMENT PRIMARY KEY,
    description TEXT,
    resolved_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
-- Subjects table
CREATE TABLE IF NOT EXISTS subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    semester INT NOT NULL,
    credits INT NOT NULL
);

-- Labs table
CREATE TABLE IF NOT EXISTS labs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    semester INT NOT NULL,
    room VARCHAR(100) NOT NULL
);
-- Tables structure
-- Example:
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL,
    role ENUM('student', 'teacher', 'admin') NOT NULL DEFAULT 'student'
);

-- Classes table
CREATE TABLE IF NOT EXISTS classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    grade VARCHAR(20),
    section VARCHAR(10),
    subject VARCHAR(100),
    faculty_id INT,
    FOREIGN KEY (faculty_id) REFERENCES users(id)
);

-- Faculty details (extends users table for extra info)
CREATE TABLE IF NOT EXISTS faculty_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    availability TEXT,
    subjects TEXT,
    max_hours_per_day INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Rooms table
CREATE TABLE IF NOT EXISTS rooms (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    capacity INT,
    type ENUM('classroom', 'lab') DEFAULT 'classroom'
);

-- Timetable table
CREATE TABLE IF NOT EXISTS timetable (
    id INT AUTO_INCREMENT PRIMARY KEY,
    class_id INT NOT NULL,
    faculty_id INT NOT NULL,
    room_id INT NOT NULL,
    day_of_week VARCHAR(10) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    FOREIGN KEY (class_id) REFERENCES classes(id),
    FOREIGN KEY (faculty_id) REFERENCES users(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
);


-- Constraints table (semester-wise)
CREATE TABLE IF NOT EXISTS constraints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    semester INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    value TEXT,
    enabled BOOLEAN DEFAULT TRUE,
    description TEXT
);

CREATE TABLE IF NOT EXISTS faculty (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    college_id VARCHAR(50) NOT NULL,
    department VARCHAR(100) NOT NULL
);

-- Assignments table
CREATE TABLE IF NOT EXISTS assignments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    semester INT NOT NULL,
    section VARCHAR(20) NOT NULL,
    subject_id INT NOT NULL,
    faculty_id INT NOT NULL,
    room_id INT NOT NULL,
    type VARCHAR(10) NOT NULL DEFAULT 'Theory',
    FOREIGN KEY (subject_id) REFERENCES subjects(id),
    FOREIGN KEY (faculty_id) REFERENCES faculty(id),
    FOREIGN KEY (room_id) REFERENCES rooms(id)
);
