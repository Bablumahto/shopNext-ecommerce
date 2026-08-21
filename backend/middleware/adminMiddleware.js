const admin = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(401).json({ message: "acess denied, admin only" });
  }
};

module.exports = { admin };
