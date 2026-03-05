import express from "express";
import { fetchStudents, addStudent } from "../controllers/studentController";

const router = express.Router();

router.get("/", fetchStudents);
router.post("/", addStudent);

export default router;
