const catchAsync = require('../utillities/catch-async.utils');
const appError = require('../utillities/app-error.utils');
const shoppingCart = require('../models/shoppingCart.model');
const Product = require('../models/product.model');



function calTotalPrice(cart) {
  let totalPrice = 0;
  cart.cartItem.forEach((item) => {
    totalPrice += item.quantity * item.price
  });
  cart.totalPrice = totalPrice
};



exports.addItemToCart = catchAsync(async (req, res) => {
  let product = await Product.findById(req.body.productId).select('price');
  if (!product) {
    return next(new appError('Product Not Found', 404));
  }

  req.body.price = product.price;
  let cartExist = await shoppingCart.findOne({ userId: req.user._id });

  if (!cartExist) {
    cartExist = new shoppingCart({
      userId: req.user._id,
      cartItem: [req.body],
    });

    calTotalPrice(cartExist);

    await cartExist.save()
    return res.status(201).json({ message: 'product added to cart', data: cartExist })
  }



  let item = cartExist.cartItem.find((item) => {
    return item.productId.toString() === req.body.productId;
  });

  if (item) {
    item.quantity += req.body.quantity || 1;
  } else {
    cartExist.cartItem.push(req.body)
  }

  calTotalPrice(cartExist);

  await cartExist.save();
  res.status(200).json({
    message: "Product added to cart",
    cart: cartExist,
    totalPrice: cartExist.totalPrice
  });

});


exports.removeItemFromCart = catchAsync(async (req, res) => {
  let cart = await shoppingCart.findOneAndUpdate(
    { userId: req.user._id },
    { $pull: { cartItem: { _id: req.params.id } } },
    { new: true }
  );

  if (!cart) {
    return next(new appError('item was not found', 404));
  }
  calTotalPrice(cart);

  res.status(200).json({
    message: "item removed from cart",
    cart: cart,
    totalPrice: cart.totalPrice
  });
});



exports.updateProductQuantity = catchAsync(async (req, res, next) => {
  //  let product = await Product.findById(req.params.id);
  const productId = req.params.id
  const { quantity } = req.body
  if (!quantity || quantity < 1) {
    return next(new appError('quantitiy must be atleast 1', 404));
  }

  let cart = await shoppingCart.findOne({ userId: req.user._id });
  if (!cart) {
    return next(new appError('Cart not found', 404));

  }

  let item = cart.cartItem.find((item) => {
    return item.productId.toString() === productId;
  });
  if (!item) {
    return next(new appError("Item not found in cart", 404));
  } else {
    item.quantity = req.body.quantity;
  }

  // if(item){
  //   item.quantity = req.body.quantity  ;
  // }
  calTotalPrice(cart);

  await cart.save();
  res.status(200).json({
    message: "item quantity updated in cart",
    cart: cart,
    totalPrice: cart.totalPrice
  });
});


exports.getUserCart = catchAsync(async (req, res, next) => {

  let cartItems = await shoppingCart.findOne({ userId: req.user._id }).populate('cartItem.productId')

  res.status(200).json({ message: "user cart", cart: cartItems })
})

exports.clearCart = catchAsync(async (req, res) => {
  await shoppingCart.findOneAndUpdate(
    { userId: req.user._id },
    { cartItem: [], totalPrice: 0 }
  );

  res.json({ message: "Cart cleared" });
});