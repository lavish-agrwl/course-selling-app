import jwt from "jsonwebtoken";

function userAuth(req, res, next) {
  const token = req.headers.token;
  if (!token) {
    return res.status(401).json({
      message: "Authentication token missing.",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_USER);
    req.user = decoded;
    next();
  } catch (error) {
    console.error("User auth error:", error.message);
    return res.status(401).json({
      message: "Invalid authentication token.",
      error: error.message,
    });
  }
}

export default userAuth;
