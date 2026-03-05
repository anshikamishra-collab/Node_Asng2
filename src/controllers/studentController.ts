import { Request, Response } from "express";
import { getStudents, createStudent } from "../services/studentService";

export const fetchStudents = async (req: Request, res: Response) => {
  const students = await getStudents();
  res.json(students);
};

export const addStudent = async (req: Request, res: Response) => {
  const { name, email } = req.body;

  const student = await createStudent(name, email);

  res.json(student);
};
