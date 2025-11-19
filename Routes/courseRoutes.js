import { Router } from "express";
import { Purchase, Course } from "../Models/index.js";
import userAuth from "../Middlewares/userAuth.js";

export const courseRouter = Router();

courseRouter.post("/purchase/:courseId", userAuth, async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    if (!course.isActive) {
      return res
        .status(400)
        .json({ message: "Course is not available for purchase." });
    }

    // Check if already purchased
    const existingPurchase = await Purchase.findOne({
      userId: req.user.userId,
      courseId: req.params.courseId,
    });

    if (existingPurchase) {
      return res.status(409).json({ message: "Course already purchased." });
    }

    await Purchase.create({
      userId: req.user.userId,
      courseId: req.params.courseId,
      price: course.price,
    });

    res.status(201).json({ message: "Course purchased successfully." });
  } catch (error) {
    res.status(500).json({ message: "Couldn't purchase course." });
  }
});

courseRouter.get("/all", async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const [courses, total] = await Promise.all([
      Course.find({ isActive: true }).skip(skip).limit(limit),
      Course.countDocuments({ isActive: true }),
    ]);

    res.json({
      courses,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalCourses: total,
    });
  } catch (error) {
    res.status(500).json({ message: "Couldn't fetch courses." });
  }
});

courseRouter.get("/:courseId", async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({ message: "Course not found." });
    }

    res.json(course);
  } catch (error) {
    res.status(500).json({ message: "Couldn't fetch course." });
  }
});
