const { PostCategory } = require('../models');

const insertIntoPostCategory = async (categoryIds, id) => {
  const newArray = categoryIds.map((element) => ({ postId: id, categoryId: element }));
  await PostCategory.bulkCreate(newArray);
};

module.exports = insertIntoPostCategory;