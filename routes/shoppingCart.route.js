const express = require('express');
const router = express.Router();
const { addItemToCart, getUserCart,
  updateProductQuantity, removeItemFromCart, clearCart
} = require('../controllers/shoppingCart.controller');
const { authentication } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');


// ---------------------------- User Route ---------------------------

//get user cart
router.get('/', authentication, authorize('user'), getUserCart);

//add new item in the cart by user
router.post('/', authentication, authorize('user'), addItemToCart)

// soft delete item from cart  by user
router.delete('/:id', authentication, authorize('user'), removeItemFromCart)

//update item quantity in cart by user
router.put('/:id', authentication, authorize('user'), updateProductQuantity)


router.delete('/clear', authentication, authorize('user'), clearCart)


//-----------------  Admin Route ------------------------
//get category by id by admin 
// router.get('/:slug',authentication ,authorize('admin'), getCategoryBySlug)





module.exports = router;