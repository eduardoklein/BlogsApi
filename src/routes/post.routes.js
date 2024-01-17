const { Router } = require('express');
const { createPost, getAllPosts } = require('../controller/post.controller');
const { createPostFieldsValidate, 
  categoriesExist } = require('../middlewares/createPostFieldsValidate');
const validateJWT = require('../auth/validateJWT');

const postRouter = Router();

postRouter.post('/', validateJWT, createPostFieldsValidate, categoriesExist, createPost);

postRouter.get('/', validateJWT, getAllPosts);

module.exports = postRouter;