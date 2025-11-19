import jwt from "jsonwebtoken";

function adminAuth(req, res, next) {
  const token = req.headers.token;
  if (!token) {
    return res.status(401).json({
      message: "Authentication token missing.",
    });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_ADMIN);
    req.admin = decoded;
    next();
  } catch (error) {
    console.error("Admin auth error:", error.message);
    return res.status(401).json({
      message: "Invalid authentication token.",
      error: error.message,
    });
  }
}

export default adminAuth;
