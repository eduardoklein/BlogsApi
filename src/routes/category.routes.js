const { Router } = require('express');
const { createCategory, getAllCategories } = require('../controller/category.controller');
const categoryFieldsValidate = require('../middlewares/categoryFieldsValidate');
const validateJWT = require('../auth/validateJWT');

const categoryRouter = Router();

categoryRouter.get('/', validateJWT, getAllCategories);

categoryRouter.post('/', categoryFieldsValidate, validateJWT, createCategory);

module.exports = categoryRouter;