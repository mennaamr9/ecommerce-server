const express = require('express');
const router = express.Router();
const { createOrder, getAllOrders} = require('../controllers/order.controller');
const {authentication} = require('../middleware/auth.middleware');
const {authorize} = require('../middleware/role.middleware');

//get all categories
// router.get('/',getAllCategories);


//-----------------  Admin Route ------------------------
// get category by id by admin 
router.get('/',authentication ,authorize('admin'), getAllOrders)

//create new category  by admin
router.post('/' , authentication , authorize('user') ,createOrder)

// //update category by id by admin
// router.put('/:slug' , authentication , authorize('admin') ,updateCategory)

// //soft delete category by admin
// router.delete('/:id' , authentication , authorize('admin') , deleteCategory)


module.exports = router;