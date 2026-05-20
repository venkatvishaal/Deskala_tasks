const express = require("express");
const router = express.Router();
const {
  createStudent,
  getStudents,
  getStudentID,
  updatestudent,
  deletestudent,
} = require("../controller/scontroller");
router.post("/", createStudent);
router.get("/", getStudents);
router.get("/:id", getStudentID);
router.put("/:id", updatestudent);
router.delete("/:id", deletestudent);

module.exports = router;
