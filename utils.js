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

// Milestone 3: Average score
const averageScore = (students) => {
    if (students.length === 0) {
        return 0;
    }

    const scores = students.map(s => s.score);

    const total = scores.reduce((sum, n) => sum + n, 0);

    const average = total / students.length;

    return Number(average.toFixed(2));
};

console.log("Average:", averageScore(students));
console.log("Empty average:", averageScore([]));

// Milestone 4: Search students by name
const searchByName = (students, query) => {
    return students.filter(s =>
        s.name.toLowerCase().includes(query.toLowerCase())
    );
};

console.log("Search sam:", searchByName(students, "sam"));
console.log("Search HAN:", searchByName(students, "HAN"));

// Milestone 5: Student summary
const getSummary = (students) => {
    if (students.length === 0) {
        return {
            total: 0,
            average: 0,
            highest: 0,
            lowest: 0
        };
    }

    const scores = students.map(s => s.score);

    return {
        total: students.length,
        average: averageScore(students),
        highest: Math.max(...scores),
        lowest: Math.min(...scores)
    };
};

console.log("Student summary:", getSummary(students));
console.log("Empty summary:", getSummary([]));