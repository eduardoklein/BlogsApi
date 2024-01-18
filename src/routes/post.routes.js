const { Router } = require('express');
const { createPost, 
  getAllPosts, getPostById, editPost, deletePost } = require('../controller/post.controller');
const { createPostFieldsValidate, 
  categoriesExist } = require('../middlewares/createPostFieldsValidate');
const updatePostFieldValidate = require('../middlewares/updatePostFieldValidate');
const validateJWT = require('../auth/validateJWT');

const postRouter = Router();

postRouter.delete('/:id', validateJWT, deletePost);

postRouter.put('/:id', validateJWT, updatePostFieldValidate, editPost);

postRouter.post('/', validateJWT, createPostFieldsValidate, categoriesExist, createPost);

postRouter.get('/:id', validateJWT, getPostById);

postRouter.get('/', validateJWT, getAllPosts);

module.exports = postRouter;