import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  try {
    const token =
      req.cookies?.token ||
      (req.headers.authorization && req.headers.authorization.split(" ")[1]);
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: " Please login. " });
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = {
      _id: decode.id,
      email: decode.email,
    };
    next();
  } catch (error) {
    const message =
      error.name === "TokenExpiredError" ? "token expired" : "invalid token";
    res.status(401).json({ success: false, message });
  }
};
export default authMiddleware;
