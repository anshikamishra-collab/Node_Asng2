export const filterPassedStudents = (students: any[]) => {
  return students.filter(student => student.grade >= 50);
};

export const getStudentNames = (students: any[]) => {
  return students.map(student => student.name);
};

export const sortStudentsByGrade = (students: any[]) => {
  return [...students].sort((a, b) => a.grade - b.grade);
};

export const getAverageAge = (students: any[]) => {
  const totalAge = students.reduce((sum, student) => sum + student.age, 0);
  return totalAge / students.length;
};