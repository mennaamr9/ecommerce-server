const mongoose = require('mongoose');
const Product = require('../models/product.model');
const Order = require('../models/order.model');
const shoppingcart = require('../models/shoppingCart.model');
const User = require('../models/user.model');
const catchAsync = require('../utillities/catch-async.utils');
const AppError = require('../utillities/app-error.utils');




// exports.createOrder = catchAsync(async (req, res, next) => {


//   const cart = await shoppingcart.findOne({ userId: req.user._id })
//     .populate("cartItem.productId");

//   if (!cart || cart.cartItem.length === 0)
//     return next(new AppError("Cart is empty", 400));



//   const user = await User.findById(req.user._id);

//   if (!user) return next(new AppError("User not found", 404));

//   let finalAddress = {};

//   if (req.body.useDefaultAddress === true) {
//     let defaultAddress = user.addresses.find(a => a.isDefault && !a.isDeleted);
//     if (!defaultAddress)
//       return next(new AppError("No default address found", 400));

//     finalAddress = defaultAddress;

//   } else {

//     finalAddress = {
//       city: req.body.city,
//       street: req.body.street,
//       phone: req.body.phone
//     };
//   }



//   const productItems = cart.cartItem.map(item => ({
//     product: item.productId._id,
//     quantity: item.quantity,
//     price: item.productId.price
//   }));



//   const totalPrice = productItems.reduce(
//     (acc, item) => acc + item.quantity * item.price,
//     0
//   );


//   const order = await Order.create({
//     user: req.user._id,
//     productItems,
//     totalPrice,
//     address: finalAddress,
//     phone: finalAddress.phone,
//   });


//   cart.cartItem = [];
//   await cart.save();


//   res.status(201).json({
//     status: "success",
//     message: "Order created successfully",
//     data: order
//   });
// });

exports.createOrder = catchAsync(async (req, res, next) => {

  const cart = await shoppingcart.findOne({ userId: req.user._id })
    .populate("cartItem.productId");

  if (!cart || cart.cartItem.length === 0)
    return next(new AppError("Cart is empty", 400));


  const user = await User.findById(req.user._id);
  if (!user) return next(new AppError("User not found", 404));

  let finalAddress = {};

  if (req.body.useDefaultAddress === true) {
    let defaultAddress = user.addresses.find(a => a.isDefault && !a.isDeleted);
    if (!defaultAddress)
      return next(new AppError("No default address found", 400));

    finalAddress = defaultAddress;

  } else {
    finalAddress = {
      city: req.body.city,
      street: req.body.street,
      phone: req.body.phone
    };
  }

  for (let item of cart.cartItem) {
    if (item.quantity > item.productId.stock) {
      return next(
        new AppError(
          `Only ${item.productId.stock} units available of ${item.productId.name}`,
          400
        )
      );
    }
  }


  const productItems = cart.cartItem.map(item => ({
    product: item.productId._id,
    quantity: item.quantity,
    price: item.productId.price
  }));

  const totalPrice = productItems.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0
  );

  const order = await Order.create({
    user: req.user._id,
    productItem: productItems,
    totalPrice,
    address: finalAddress,
    phone: finalAddress.phone,
  });


  for (let item of cart.cartItem) {
    const product = await Product.findById(item.productId._id);

    product.stock -= item.quantity;
    if (product.stock < 0) product.stock = 0; // احتياطي

    await product.save();
  }


  // 9) فضّي الكارت
  cart.cartItem = [];
  cart.totalPrice = 0;
  await cart.save();


  // 10) Response
  res.status(201).json({
    status: "success",
    message: "Order created successfully",
    data: order
  });
});



exports.cancelOrder = catchAsync(async (req, res, next) => {

  const order = await Order.findOne({
    _id: req.params.id,
    user: req.user._id
  });

  if (!order) return next(new AppError("Order not found", 404));

  if (order.status === "shipping" || order.status === "delivered")
    return next(new AppError("Cannot cancel this order now", 400));

  order.status = "canceled";
  await order.save();

  res.status(200).json({
    message: "Order canceled successfully",
    order
  });
});


exports.updateOrderStatus = catchAsync(async (req, res, next) => {

  const order = await Order.findById(req.params.id);

  if (!order) return next(new AppError("Order not found", 404));

  order.status = req.body.status;
  await order.save();

  res.status(200).json({
    message: "Order status updated",
    order
  });
});




// exports.createOrder = catchAsync(async (req, res ,next) => {

//   const cart = await shoppingcart.findOne({ userId: req.user._id }).populate('cartItem.productId')
//   if(!cart){
//     return next(new AppError('cart is empty ' ,404))
//   }   
//   const user = await User.findById(req.user.id);
//   let totlaOrderPrice = cart.totalPrice;

//   // const { productItem, orderDate, address, status, phone } = req.body;

//   const order = await Order.create({
//     userId:user,
//     cartItem:cart.cartItem,
//     totlaOrderPrice,
//     orderDate,
//     totalPrice,
//     status,
//     address,
//     phone
//   });

//    res.status(201).json({
//     message: "Order created successfully",
//     data: order
//   });




//   // let totalPrice = 0;
//   // let finalOrder = [];


//   // for (let i = 0; i < productItem.length; i++) {
//   //   let item = productItem[i];


//   //   const myProduct = await Product.findOneAndUpdate(
//   //     { _id: item.product, stock: { $gte: item.quantity } },
//   //     { $inc: { stock: -item.quantity } },
//   //     { new: true }
//   //   );

//     // if (!myProduct) {
//     //   return res.status(400).json({
//     //     message: `Product ${item.product} not found OR stock is less than quantity`
//     //   });
//     // }

//     // totalPrice += myProduct.price * item.quantity;

//   //   finalOrder.push({
//   //     product: item.product,
//   //     price: myProduct.price,
//   //     quantity: item.quantity
//   //   });
//   // }


//   // const myOrder = await Order.create({
//   //   user: userId,
//   //   productItem: finalOrder,
//   //   orderDate,
//   //   totalPrice,
//   //   status,
//   //   address,
//   //   phone
//   // });


// });


exports.getAllOrders = catchAsync(async (req, res) => {
  const orders = await Order.find().populate('productItem');
  res.status(200).json({ message: 'all orders', data: orders })
});


exports.getUserOrder = catchAsync(async (req, res) => {
  const user = req.user.id;
  const order = await Order.findOne({ user });
  if (order) {
    res.status(200).json({ message: `order (${user}) details`, data: order });
  }
});



// // exports.createOrder = catchAsync(async (req, res)=>{
// //   const session = await mongoose.startSession();
// //   session.startTransaction();

// //   const userId = req.user._id;
// //   const {productItem , orderDate , address ,status , phone} = req.body;
// //   let totalPrice = 0 ;
// //   let finalOrder =[];

// //   for(let i =0 ; i < productItem.length ; i++){
// //       let item = productItem[i];
// //       const myProduct = await Product.findOneAndUpdate(
// //           {_id :item.product ,stock:{$gte:item.quantity}},
// //           {$inc:{stock:-item.quantity}},
// //           {new:true,session}
// //       );

// //       if(!myProduct){
// //         throw new Error (`product ${item.product} not found or stock less than quantity`)
// //       } ;

// //       totalPrice += myProduct.price *item.quantity ;

// //       finalOrder.push({
// //         product : item.product,
// //         price : myProduct.price,
// //         quantity : item.quantity

// //       })
// //   }

// //   const myOrder = await Order.create(
// //     {user:userId,
// //     productItem:finalOrder,
// //     orderDate,
// //     totalPrice,
// //     status,
// //     address,
// //     phone}
// //     ,{session});

// //   await session.commitTransaction();
// //   session.endSession();
// //   res.status(201).json({ message: 'order created', data: myOrder });

// // })