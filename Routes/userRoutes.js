import { Router } from "express";
import { User, Purchase } from "../Models/index.js";
import userAuth from "../Middlewares/userAuth.js";
import { validate } from "../Middlewares/validate.js";
import { signUpSchema, signInSchema } from "../Utils/validationSchemas.js";
import { handleSignup, handleSignin } from "../Utils/authHandler.js";

const userRouter = Router();

userRouter.post("/signup", validate(signUpSchema), (req, res) =>
  handleSignup(User, req.validatedData, res)
);

userRouter.post("/signin", validate(signInSchema), (req, res) =>
  handleSignin(User, req.validatedData, process.env.JWT_SECRET_USER, res)
);

userRouter.get("/purchases", userAuth, async (req, res) => {
  try {
    const purchases = await Purchase.find({
      userId: req.user.userId,
    }).populate("courseId");

    res.json({ purchases });
  } catch (error) {
    res.status(500).json({ message: "Couldn't fetch purchases." });
  }
});

export default userRouter;
