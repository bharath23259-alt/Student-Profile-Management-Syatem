const jwt = require("jsonwebtoken");

const generateToken = async (userid, name, role) => {
  const payload = {
    id: userid,
    user_name: name,
    user_role: role,
  };

  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });
};

const verifyToken = (req, res, next) => {
  const token = req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(403).json({ message: "Token is not provided" });
  }

  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedToken;
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized Access: Token is Invalid" });
  }
};

module.exports = { generateToken, verifyToken };
