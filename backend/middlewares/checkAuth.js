import jwt from "jsonwebtoken";

export const checkAuth = (req, res, next) => {
  const token = req.cookies.token;
  try {
    if (!token) {
      return res.status(401).json({ error: "Not authenticated. Please Login" });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_secret);

    req.user = decoded;

    return next();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
