const express = require('express');
const router = express.Router();
const { getAllProducts, getProductBySlug ,
   createProduct , updateProduct ,deleteProduct
 } = require('../controllers/products.controller');
const {authentication} = require('../middleware/auth.middleware');
const {authorize} = require('../middleware/role.middleware');
const upload = require('../middleware/upload.middleware')

//get all products
router.get('/',getAllProducts);


//-----------------  Admin Route ------------------------
//get product by slug by admin 
router.get('/:slug', getProductBySlug)

//create new product  by admin
router.post('/' , upload.single('Image') ,createProduct)

//update product by slug by admin
router.put('/:slug' , authentication , authorize('admin'),upload.single('Image') ,updateProduct)

//soft delete product by admin
router.delete('/:id'  , deleteProduct)


module.exports = router;