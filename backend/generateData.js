const fs = require('fs');

const currentData = JSON.parse(fs.readFileSync('data.json', 'utf8'));

const subjectPool = [
    "VECTOR SPACES, SAMPLING THEORY & OPTIMIZATION",
    "DATA STRUCTURES WITH APPLICATIONS",
    "DIGITAL LOGIC DESIGN",
    "OPERATING SYSTEMS",
    "DATABASE MANAGEMENT SYSTEMS",
    "COMPUTER NETWORKS",
    "SOFTWARE ENGINEERING",
    "ARTIFICIAL INTELLIGENCE",
    "MACHINE LEARNING",
    "CLOUD COMPUTING",
    "BIG DATA ANALYTICS",
    "CYBER SECURITY",
    "INTERNET OF THINGS",
    "MOBILE APPLICATION DEVELOPMENT",
    "WEB TECHNOLOGIES",
    "COMPUTER GRAPHICS",
    "DISCRETE MATHEMATICAL STRUCTURES",
    "DESIGN AND ANALYSIS OF ALGORITHMS",
    "OBJECT ORIENTED PROGRAMMING WITH JAVA",
    "PYTHON PROGRAMMING",
    "MICROPROCESSORS AND MICROCONTROLLERS",
    "THEORY OF COMPUTATION",
    "UNIX PROGRAMMING",
    "COMPILER DESIGN",
    "DATA MINING AND DATA WAREHOUSING",
    "DISTRIBUTED SYSTEMS",
    "CRYPTOGRAPHY AND NETWORK SECURITY",
    "NATURAL LANGUAGE PROCESSING",
    "BLOCKCHAIN TECHNOLOGY",
    "DEEP LEARNING",
    "PARALLEL COMPUTING",
    "USER INTERFACE DESIGN"
];

const grades = ["O", "A+", "A", "B+", "B", "C", "P"];
const gradePoints = { "O": 10, "A+": 9, "A": 8, "B+": 7, "B": 6, "C": 5, "P": 4 };

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomGrade() {
    return grades[Math.floor(Math.random() * grades.length)];
}

for (const usn in currentData.students) {
    const student = currentData.students[usn];
    student.semesters = {};
    
    for (let i = 1; i <= 8; i++) {
        const semesterResults = [];
        const usedSubjects = new Set();
        
        while (semesterResults.length < 9) { // Updated to 9 subjects
            const subject = subjectPool[Math.floor(Math.random() * subjectPool.length)];
            if (!usedSubjects.has(subject)) {
                usedSubjects.add(subject);
                const grade = getRandomGrade();
                semesterResults.push({
                    course: subject,
                    credits: getRandomInt(2, 4),
                    grade: grade,
                    points: gradePoints[grade]
                });
            }
        }
        student.semesters[i.toString()] = semesterResults;
    }
}

fs.writeFileSync('data.json', JSON.stringify(currentData, null, 2));
console.log('Successfully updated data.json with 9 subjects per semester');
