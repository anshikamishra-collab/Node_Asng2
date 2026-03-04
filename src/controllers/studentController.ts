import { Request, Response } from "express";
import {
  filterPassedStudents,
  getStudentNames,
  sortStudentsByGrade,
  getAverageAge,
} from "../services/studentService";

export const handleStudents = (req: Request, res: Response) => {
  try {
    const students = req.body.students;

    if (!students || !Array.isArray(students)) {
      return res.status(400).json({ message: "Invalid students array" });
    }

    const result = {
      passedStudents: filterPassedStudents(students),
      studentNames: getStudentNames(students),
      sortedByGrade: sortStudentsByGrade(students),
      averageAge: getAverageAge(students),
    };

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
