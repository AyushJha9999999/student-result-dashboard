const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDB() {
    const config = {
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    };

    try {
        const connection = await mysql.createConnection(config);
        console.log('Connected to MySQL server.');

        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`Database ${process.env.DB_NAME} created or already exists.`);
        
        await connection.changeUser({ database: process.env.DB_NAME });

        // Create Students table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS students (
                usn VARCHAR(20) PRIMARY KEY,
                student_name VARCHAR(100) NOT NULL
            )
        `);

        // Create Results table
        await connection.query(`
            CREATE TABLE IF NOT EXISTS results (
                id INT AUTO_INCREMENT PRIMARY KEY,
                usn VARCHAR(20),
                subject_name VARCHAR(100) NOT NULL,
                theory_marks INT DEFAULT 0,
                lab_marks INT DEFAULT 0,
                final_total INT DEFAULT 0,
                FOREIGN KEY (usn) REFERENCES students(usn) ON DELETE CASCADE
            )
        `);
        console.log('Tables created.');

        // Seed Data from images
        const students = [
            ['1DS23IS129', 'RAHUL RAM L'],
            ['1DS23IS130', 'RAJAT DESHAK'],
            ['1DS23IS131', 'RAJATH ADITHYA KUMAR'],
            ['1DS23IS132', 'RAKSHITA RAMESH LANGOTI'],
            ['1DS23IS133', 'RISHU RAJ'],
            ['1DS23IS134', 'RITHIKA L'],
            ['1DS23IS135', 'RITU SHREE'],
            ['1DS23IS136', 'RYAN TOM VINOY'],
            ['1DS23IS137', 'S Y VIKAS'],
            ['1DS23IS138', 'SACHIN PATIL'],
            ['1DS23IS139', 'SAHANA PATIL'],
            ['1DS23IS140', 'SAKSHI SHETTY'],
            ['1DS24IS081', 'RAHUL SHARMA'] // Old USN for compatibility
        ];

        for (const [usn, name] of students) {
            await connection.query('INSERT IGNORE INTO students (usn, student_name) VALUES (?, ?)', [usn, name]);
        }

        const results = [
            // Database Management Systems (From Images)
            ['1DS23IS129', 'Database Management Systems', 23, 17, 40],
            ['1DS23IS130', 'Database Management Systems', 28, 17, 45],
            ['1DS23IS131', 'Database Management Systems', 26, 18, 44],
            ['1DS23IS132', 'Database Management Systems', 27, 18, 45],
            ['1DS23IS133', 'Database Management Systems', 20, 19, 39],
            ['1DS23IS134', 'Database Management Systems', 27, 17, 44],
            ['1DS23IS135', 'Database Management Systems', 25, 17, 42],
            ['1DS23IS136', 'Database Management Systems', 26, 18, 44],
            ['1DS23IS137', 'Database Management Systems', 23, 19, 42],
            ['1DS23IS138', 'Database Management Systems', 23, 17, 40],
            ['1DS23IS139', 'Database Management Systems', 28, 17, 45],
            ['1DS23IS140', 'Database Management Systems', 28, 18, 46],
            
            // Adding a second subject for all to show totals
            ['1DS23IS129', 'Computer Networks', 35, 15, 50],
            ['1DS23IS130', 'Computer Networks', 40, 14, 54],
            ['1DS23IS131', 'Computer Networks', 38, 16, 54],
            ['1DS23IS132', 'Computer Networks', 42, 12, 54],
            ['1DS23IS133', 'Computer Networks', 30, 18, 48],
            ['1DS24IS081', 'Database Management Systems', 25, 18, 43],
            ['1DS24IS081', 'Computer Networks', 30, 15, 45]
        ];

        // Clear old results to avoid duplicates during seeding
        await connection.query('DELETE FROM results');

        for (const [usn, subject, theory, lab, total] of results) {
            await connection.query('INSERT INTO results (usn, subject_name, theory_marks, lab_marks, final_total) VALUES (?, ?, ?, ?, ?)', [usn, subject, theory, lab, total]);
        }

        console.log('Data seeded successfully.');
        await connection.end();
    } catch (error) {
        console.error('Error initializing database:', error);
        console.log('\nTIP: Make sure MySQL is running and your .env credentials are correct.');
    }
}

initDB();
