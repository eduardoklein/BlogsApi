const isNewUserFieldMissing = (req, res, next) => {
  const { displayName, email, password } = req.body;
  if (!displayName || !email || !password) {
    res.status(400).json({ message: 'Some required fields are missing' });
  }
  next();
}; 

module.exports = isNewUserFieldMissing;