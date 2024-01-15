const { Router } = require('express');
const { createUser } = require('../controller/user.controller');
const validateNewUser = require('../middlewares/validateNewUser');
const isNewUserFieldMissing = require('../middlewares/isNewUserFieldMissing');

const userRouter = Router();

userRouter.post('/', isNewUserFieldMissing, validateNewUser, createUser);

module.exports = userRouter;