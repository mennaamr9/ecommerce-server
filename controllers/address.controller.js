const catchAsync = require('../utillities/catch-async.utils')
const appError = require('../utillities/app-error.utils')
const userModel = require('../models/user.model');


exports.addAddress = catchAsync(async(req,res)=>{
   const user = await userModel.findById(req.user.id);
     if (!user) return next(new appError("User not found", 404));


   if(req.body.isDefault){
    user.addresses.forEach(element => {
        element.isDefault = false; 
    });
   }

   user.addresses.push(req.body);
   await user.save();

   res.status(201).json({message:'new address added' , addresses:user.addresses})
});

exports.getAllAddresses = catchAsync(async (req, res) => {
  const user = await userModel.findById(req.user._id);
  const activeAddresses = user.addresses.filter(addr => addr.isDeleted === false);

  res.status(200).json({message: "All user Addresses", addresses:activeAddresses});
});


exports.getDefaultAddress = catchAsync(async (req, res) => {
  const user = await userModel.findById(req.user._id);

  const defaultAddress = user.addresses.find(
  el => el.isDefault === true && el.isDeleted === false
);
  res.status(200).json({message: "user default address", address: defaultAddress});
});


exports.editAddress = catchAsync(async (req, res , next) => {
  const user = await userModel.findById(req.user.id);
  if (!user) return next(new appError("User not found", 404));

  const address = user.addresses.id(req.params.id);
  if (!address) return next(new appError("Address not found", 404));

  
  address.city = req.body.city ?? address.city;
  address.street = req.body.street ?? address.street;
  address.phone = req.body.phone ?? address.phone;

  if (req.body.isDefault === true) {
    user.addresses.forEach(a => a.isDefault = false);
    address.isDefault = true;
  }

  await user.save();

  res.status(200).json({ message: "Address updated", address });
});


exports.deleteAddress = catchAsync(async(req,res , next)=>{
  


  const user = await userModel.findById(req.user.id);
  if (!user) return next(new appError("User not found", 404));

console.log("User Addresses:", user.addresses);
console.log("Param ID:", req.params.id);

  const address = user.addresses.id(req.params.id);
  if (!address) {
    return next(new appError("Address not found", 404));
  }

  address.isDeleted = true;

  if (address.isDefault) {
    address.isDefault = false;
  }

  await user.save();

  res.status(200).json({
    message:"Address soft deleted",
    deletedAddressId: address._id
  });
});


