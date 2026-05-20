const Student = require("../models/studentmodel");

//Create Student data

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (error) {
    res.status(500).json(error);
  }
};

//Read all the student data
exports.getStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    res.json(students);
  } catch (error) {
    res.status(500).json(error);
  }
};

//Read the data of a particular student
exports.getStudentID = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json(error);
  }
};

//Update the data of a particular student

exports.updatestudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    await student.update(req.body);
    res.json(student);
  } catch (error) {
    res.status(500).json(error);
  }
};

//Delete a particular student data

exports.deletestudent = async (req, res) => {
  try {
    const student = await Student.findByPk(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    await student.destroy();
    res.json({ message: "Record deleted sucessfully" });
  } catch (error) {
    res.status(500).json(error);
  }
};
