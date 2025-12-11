const User = require('../models/user.model');
const catchAsync = require('../utillities/catch-async.utils');
const AppError = require('../utillities/app-error.utils');



exports.getAllUsers =catchAsync(async(req,res)=>{
  const users = await User.find();
  res.status(200).json({message:'all users' , data:users})
});


exports.createUser =(role) => catchAsync(async(req,res)=>{

      const {name, password , email ,phone} = req.body; 
      const user = await User.create({name, password , email ,phone});
      res.status(201).json({message:'add new user', data:user})
});


exports.getProfile = catchAsync(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) return res.status(404).json({ message: "User not found" });

  res.status(200).json({
    status: "success",
    user
  });
});





