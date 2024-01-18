const { Router } = require('express');
const { createUser, 
  getAllUsers, getUserById, deleteCurrentUser } = require('../controller/user.controller');
const validateNewUser = require('../middlewares/validateNewUser');
const isNewUserFieldMissing = require('../middlewares/isNewUserFieldMissing');
const validateJWT = require('../auth/validateJWT');

const userRouter = Router();

userRouter.delete('/me', validateJWT, deleteCurrentUser);

userRouter.get('/:id', validateJWT, getUserById);

userRouter.get('/', validateJWT, getAllUsers);

userRouter.post('/', isNewUserFieldMissing, validateNewUser, createUser);

module.exports = userRouter;