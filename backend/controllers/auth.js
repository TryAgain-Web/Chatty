const {validationResult} = require('express-validator');

const bcrypt = require('bcryptjs');

const user = require('../models/user');

exports.signup = async (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = new Error('Validation failed');
    error.statusCode = 422;
    error.data = errors.array();
    return next(error);
  }

  const name = req.body.name;
  const email = req.body.email;
  const password = req.body.password;

  try {
    const hashedPassword = await bcrypt.hash(password, 12);

    const userDetails = {
      name:name,
      email:email,
      password:hashedPassword
    }
    const result = await user.save(userDetails);

    res.status(201).json({message: 'User created', userId: result[0].insertId});
  } catch (err) {
    if (!err.statusCode) {
      err.statusCode = 500;
    }
    next(err);
  }
}
