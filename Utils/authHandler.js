import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function handleSignup(Model, data, res) {
  const hashedPass = await bcrypt.hash(data.password, 10);

  try {
    await Model.create({
      ...data,
      password: hashedPass,
    });

    return res.status(201).json({
      message: "You are signed up successfully.",
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "User already exists.",
      });
    }
    return res.status(500).json({
      message: "Couldn't sign up.",
    });
  }
}

export async function handleSignin(Model, data, jwtSecret, res) {
  try {
    const user = await Model.findOne({ username: data.username });

    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials.",
      });
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid credentials.",
      });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      jwtSecret,
      { expiresIn: "24h" }
    );

    return res.status(200).json({
      message: "Signed in successfully.",
      token,
    });
  } catch (error) {
    console.error("Sign in error:", error);
    return res.status(500).json({
      message: "Couldn't sign in.",
      error: error.message,
    });
  }
}
