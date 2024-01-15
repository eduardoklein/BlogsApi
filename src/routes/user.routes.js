const { Router } = require('express');
const { createUser, getAllUsers } = require('../controller/user.controller');
const validateNewUser = require('../middlewares/validateNewUser');
const isNewUserFieldMissing = require('../middlewares/isNewUserFieldMissing');
const validateJWT = require('../auth/validateJWT');

const userRouter = Router();

userRouter.get('/', validateJWT, getAllUsers);

userRouter.post('/', isNewUserFieldMissing, validateNewUser, createUser);

module.exports = userRouter;