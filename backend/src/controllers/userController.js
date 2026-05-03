const getCurrentUser = async (req, res) => {
  return res.status(200).json({
    message: "Protected route access granted",
    user: req.user,
  });
};

module.exports = {
  getCurrentUser,
};
