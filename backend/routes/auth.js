const express = require('express');

const {body} = require('express-validator');

const router = express.Router();

const authController = require('../controllers/auth');

const user = require('../models/user');

router.post(
  '/signup',
  [body('name').trim().not().isEmpty(),
    body('email').isEmail().withMessage('please enter a valid email')
    .custom(async (email) =>{
      const existingUser = await user.findByEmail(email);
      if(existingUser[0].length > 0){
        return Promise.reject('Email already exists');
      }
    })
    .normalizeEmail(),
    body('password').trim().isLength({min: 7})
  ], authController.signup);

  module.exports = router;
