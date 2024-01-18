const { Router } = require('express');
const { createPost, getAllPosts, getPostById, editPost } = require('../controller/post.controller');
const { createPostFieldsValidate, 
  categoriesExist } = require('../middlewares/createPostFieldsValidate');
const updatePostFieldValidate = require('../middlewares/updatePostFieldValidate');
const validateJWT = require('../auth/validateJWT');

const postRouter = Router();

postRouter.put('/:id', validateJWT, updatePostFieldValidate, editPost);

postRouter.post('/', validateJWT, createPostFieldsValidate, categoriesExist, createPost);

postRouter.get('/:id', validateJWT, getPostById);

postRouter.get('/', validateJWT, getAllPosts);

module.exports = postRouter;