const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Load data from JSON
const dataPath = path.join(__dirname, 'data.json');
let studentData = { students: {} };

try {
    const rawData = fs.readFileSync(dataPath);
    studentData = JSON.parse(rawData);
    console.log('Data loaded from data.json successfully.');
} catch (error) {
    console.error('Error loading data.json:', error);
}

// API route to get student results by USN
app.get('/api/results/:usn', (req, res) => {
    const usn = req.params.usn.toUpperCase().trim();
    const studentInfo = studentData.students[usn];

    if (!studentInfo) {
        return res.status(404).json({ message: 'Student not found. Please try USN from your spreadsheet (e.g. 1DS23IS129)' });
    }

    // Map JSON format to the format expected by the frontend
    const response = {
        student: {
            usn: usn,
            student_name: studentInfo.name
        },
        results: studentInfo.results.map(r => ({
            subject_name: r.subject,
            theory_marks: r.theory,
            lab_marks: r.lab,
            final_total: r.total
        }))
    };

    res.json(response);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} (Standalone Mode - No MySQL Required)`);
});
