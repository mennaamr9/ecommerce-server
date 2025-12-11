const jwt = require('jsonwebtoken')
const User = require('../models/user.model')
const catchAsync = require('../utillities/catch-async.utils');
const AppError = require('../utillities/app-error.utils');

const signToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, name: user.name },
    process.env.SECRET_KEY,
    { expiresIn: process.env.JWT_EXPIRES_IN }

  )
}

exports.login =catchAsync(async(req , res)=>{
  const {email,password} = req.body;
  const myUser = await User.findOne({email});
  if(!myUser){
    return res.status(404).json({message:'error , invalid email or password'});

  }
  const correctPassword = await myUser.correctPassword(password);
  if(!correctPassword){
    return res.status(404).json({message:'error , invalid email or password'});
  }

  const token = signToken(myUser);
  res.status(200).json({message:'login succesful' , data:token})
}) ;


exports.register = catchAsync(async(req, res )=>{
      const {name , email , password , phone , addresses } = req.body;

      const userExists = await User.findOne({email})
      if(userExists){
        return res.status(400).json({message:'email already exists'})
      }

      const newUser = await User.create({
        name,
        email,
        password,
        phone,
        addresses 
      })

      const token = signToken(newUser);
      res.status(201).json({message:"registration successful", token:token,
             user:{
              id:newUser._id,
              name:newUser.name,
              email:newUser.email,
              role:newUser.role,
              addresses: newUser.addresses
             },
      })

})
