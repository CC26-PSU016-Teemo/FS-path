import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {

  try {

    // ambil header authorization
    const authHeader = req.headers.authorization;

    // cek ada token atau tidak
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    // ambil token saja
    const token = authHeader.split(" ")[1];

    // verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // simpan data user ke request
    req.user = decoded;

    next();

  } catch (error) {

    return res.status(401).json({
      message: "Invalid token" + error.message,
    });

  }

};