CREATE DATABASE IF NOT EXISTS student_results;
USE student_results;

CREATE TABLE IF NOT EXISTS students (
    usn VARCHAR(20) PRIMARY KEY,
    student_name VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usn VARCHAR(20),
    subject_name VARCHAR(100) NOT NULL,
    theory_marks INT DEFAULT 0,
    lab_marks INT DEFAULT 0,
    final_total INT DEFAULT 0,
    FOREIGN KEY (usn) REFERENCES students(usn) ON DELETE CASCADE
);
