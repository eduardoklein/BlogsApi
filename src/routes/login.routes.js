const { Router } = require('express');
const isRequiredFieldMissing = require('../middlewares/isRequiredFieldMissing');
const { validateLogin } = require('../controller/login.controller');

const loginRouter = Router();

loginRouter.post('/', isRequiredFieldMissing, validateLogin);

module.exports = loginRouter;