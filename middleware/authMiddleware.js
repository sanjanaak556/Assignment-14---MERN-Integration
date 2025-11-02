const jwt = require("jsonwebtoken");
const User = require("../models/usermodel");
require("dotenv").config();

exports.protect = async (req, res, next) => {
  let token;

  //  Check Bearer header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  //  fallback if token ever sent via cookies
  if (!token && req.cookies?.token) {
    token = req.cookies.token;
  }

  if (!token) {
    console.log("❌ Token missing from request headers");
    return res.status(401).json({ message: "Not authorized, token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) return res.status(404).json({ message: "User not found" });

    next();
  } catch (err) {
    console.log("❌ Token error:", err.message);
    res.status(401).json({ message: "Token invalid" });
  }
};

// Role-based access
exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user)
      return res.status(401).json({ message: "Not authorized" });
    if (!roles.includes(req.user.usertype)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};

