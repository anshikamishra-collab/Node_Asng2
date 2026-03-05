import pool from "../db/postgres";
export const getStudents = async () => {
  const result = await pool.query("SELECT * FROM students");
  return result.rows;
};

export const createStudent = async (name: string, email: string) => {
  const result = await pool.query(
    "INSERT INTO students (name, email) VALUES ($1, $2) RETURNING *",
    [name, email],
  );

  return result.rows[0];
};
