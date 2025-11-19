import jwt from "jsonwebtoken";
import { Router } from "express";
import { Admin, Course } from "../Models/index.js";
import adminAuth from "../Middlewares/adminAuth.js";
import { validate } from "../Middlewares/validate.js";
import {
  signUpSchema,
  signInSchema,
  courseSchema,
} from "../Utils/validationSchemas.js";
import { handleSignup, handleSignin } from "../Utils/authHandler.js";

const adminRouter = Router();

adminRouter.post("/signup", validate(signUpSchema), (req, res) =>
  handleSignup(Admin, req.validatedData, res)
);

adminRouter.post("/signin", validate(signInSchema), (req, res) =>
  handleSignin(Admin, req.validatedData, process.env.JWT_SECRET_ADMIN, res)
);

adminRouter.post(
  "/courses/add",
  adminAuth,
  validate(courseSchema),
  async (req, res) => {
    try {
      await Course.create({
        ...req.validatedData,
        createdBy: req.admin.userId,
      });
      res.status(201).json({ message: "Course added successfully" });
    } catch (error) {
      res.status(500).json({ message: "Couldn't add course." });
    }
  }
);

adminRouter.put(
  "/courses/edit/:courseId",
  adminAuth,
  validate(courseSchema),
  async (req, res) => {
    try {
      const course = await Course.findById(req.params.courseId);

      if (!course) {
        return res.status(404).json({ message: "Course not found." });
      }

      // Check if admin is the creator
      if (course.createdBy.toString() !== req.admin.userId) {
        return res.status(403).json({
          message: "You can only edit courses created by you.",
        });
      }

      const updatedCourse = await Course.findByIdAndUpdate(
        req.params.courseId,
        req.validatedData,
        { new: true }
      );

      res.json({
        message: "Course updated successfully",
        course: updatedCourse,
      });
    } catch (error) {
      res.status(500).json({ message: "Couldn't edit course." });
    }
  }
);

adminRouter.delete("/courses/delete/:courseId", adminAuth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    // Check if admin is the creator
    if (course.createdBy.toString() !== req.admin.userId) {
      return res.status(403).json({
        message: "You can only delete courses created by you.",
      });
    }

    await Course.findByIdAndDelete(req.params.courseId);
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Couldn't delete course." });
  }
});

export default adminRouter;
