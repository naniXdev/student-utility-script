const students = [
    { name: "Hana", score: 90, track: "Frontend" },
    { name: "Dawit", score: 72, track: "Backend" },
    { name: "Sara", score: 85, track: "Frontend" },
    { name: "Samuel", score: 58, track: "Backend" }
];

// Milestone 1: Grade calculation
const calculateGrade = (score) => {
    if (score >= 90) {
        return "A";
    }
    else if (score >= 80) {
        return "B";
    }
    else if (score >= 70) {
        return "C";
    }
    else {
        return "F";
    }
};

console.log("Grade:", calculateGrade(85));

// Milestone 2: Filter students
const filterStudents = (students, minScore) => {
    return students.filter(s => s.score >= minScore);
};

console.log("Filtered students:", filterStudents(students, 80));