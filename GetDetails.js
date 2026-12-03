const express = require("express");
const Student = require("./models/StudentModel");
const { verifyToken } = require("./AuthMiddleware");

const router = express.Router();

router.use(verifyToken);

router.get("/", async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({
      message: "Student Details fetched successfully",
      student,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error fetching student details", error: error.message });
  }
});

router.put("/", async (req, res) => {
  try {
    const { name, rollNumber, course } = req.body;
    const updateFields = {};

    if (name !== undefined) updateFields.name = name;
    if (rollNumber !== undefined) updateFields.rollNumber = rollNumber;
    if (course !== undefined) updateFields.course = course;

    const student = await Student.findByIdAndUpdate(
      req.user.id,
      updateFields,
      { new: true, runValidators: true }
    ).select("-password");

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({
      message: "Student Details updated successfully",
      student,
    });
  } catch (error) {
    return res.status(500).json({ message: "Error updating student details", error: error.message });
  }
});

router.delete("/", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.user.id);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json({ message: "Student Profile deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Error deleting student profile", error: error.message });
  }
});

module.exports = router;
