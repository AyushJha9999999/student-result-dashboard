USE student_results;

-- Insert Students
INSERT INTO students (usn, student_name) VALUES 
('1DS24IS081', 'Rahul Sharma'),
('1DS24IS032', 'Priya Singh'),
('1DS24IS105', 'Amit Verma'),
('1DS24IS012', 'Sneha Reddy'),
('1DS24IS055', 'Vikram Malhotra');

-- Insert Results for Rahul Sharma
INSERT INTO results (usn, subject_name, theory_marks, lab_marks, final_total) VALUES 
('1DS24IS081', 'Database Management Systems', 55, 22, 77),
('1DS24IS081', 'Computer Networks', 60, 20, 80),
('1DS24IS081', 'Operating Systems', 48, 18, 66),
('1DS24IS081', 'Software Engineering', 65, 0, 65),
('1DS24IS081', 'Web Programming Lab', 0, 45, 45);

-- Insert Results for Priya Singh
INSERT INTO results (usn, subject_name, theory_marks, lab_marks, final_total) VALUES 
('1DS24IS032', 'Database Management Systems', 62, 24, 86),
('1DS24IS032', 'Computer Networks', 58, 22, 80),
('1DS24IS032', 'Operating Systems', 55, 20, 75),
('1DS24IS032', 'Software Engineering', 70, 0, 70),
('1DS24IS032', 'Web Programming Lab', 0, 48, 48);

-- Insert Results for Amit Verma
INSERT INTO results (usn, subject_name, theory_marks, lab_marks, final_total) VALUES 
('1DS24IS105', 'Database Management Systems', 40, 15, 55),
('1DS24IS105', 'Computer Networks', 35, 12, 47),
('1DS24IS105', 'Operating Systems', 42, 14, 56),
('1DS24IS105', 'Software Engineering', 50, 0, 50),
('1DS24IS105', 'Web Programming Lab', 0, 30, 30);
