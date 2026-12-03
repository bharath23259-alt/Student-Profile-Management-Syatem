const express = require("express");
const bcrypt = require("bcryptjs");
const Student = require("./models/StudentModel");
const { generateToken } = require("./AuthMiddleware");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, password, rollNumber, course, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    const normalizedEmail = email.toLowerCase();
    const existingStudent = await Student.findOne({ email: normalizedEmail });

    if (existingStudent) {
      return res.status(409).json({ message: "Student with this email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = new Student({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      rollNumber,
      course,
      role: role || "student",
    });

    const savedStudent = await newStudent.save();
    const token = await generateToken(savedStudent._id, savedStudent.name, savedStudent.role);

    return res.status(201).json({
      message: "Registration successful",
      token,
      student: {
        id: savedStudent._id,
        name: savedStudent.name,
        email: savedStudent.email,
        rollNumber: savedStudent.rollNumber,
        course: savedStudent.course,
        role: savedStudent.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: "Error registering student", error: error.message });
  }
});

module.exports = router;
