const { Category } = require('../models');

const createPostFieldsValidate = (req, res, next) => {
  const { title, content, categoryIds } = req.body;
  if (!title || !content || !categoryIds) {
    return res.status(400).json({ message: 'Some required fields are missing' });
  }
  next();
};

const categoriesExist = async (req, res, next) => {
  const { categoryIds } = req.body;
  if (!categoryIds || !Array.isArray(categoryIds) || categoryIds.length === 0) {
    return res.status(400).json({ message: 'Invalid or empty "categoryIds" array' });
  }
  const { count } = await Category.findAndCountAll({ where: { id: categoryIds } });
  if (count < categoryIds.length) {
    return res.status(400).json({ message: 'one or more "categoryIds" not found' });
  }
  next();
};

module.exports = {
  createPostFieldsValidate,
  categoriesExist,
};