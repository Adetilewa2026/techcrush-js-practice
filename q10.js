
const gradeScore = (score) => {
  if (score >= 70) return 'A';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C';
  if (score >= 40) return 'D';
  return 'F';
};

const summarizeStudent = (studentsArray) => {
  return studentsArray.map((student) => {

    const letterGrade = gradeScore(student.score);

    return `${student.name} scored ${student.score} — Grade: ${letterGrade}`;
  });
};


const classList = [
  { name: "Amara", score: 88 },
  { name: "Alade", score: 62 },
  { name: "Samson", score: 45 }
];

console.log(summarizeStudent(classList));