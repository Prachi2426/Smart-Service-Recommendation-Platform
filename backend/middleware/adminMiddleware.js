const jwt = require("jsonwebtoken");

const adminMiddleware = (
  req,
  res,
  next
) => {

  try {

    const token =
      req.headers.authorization;

    console.log("TOKEN:", token);

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    console.log("DECODED:", decoded);

    if (
      decoded.role !== "admin"
    ) {

      return res.status(403).json({
        message: "Admin Only",
      });

    }

    req.user = decoded;

    next();

  } catch (error) {

    console.log(error);

    return res.status(401).json({
      message: "Invalid Token",
    });

  }

};

module.exports = adminMiddleware;