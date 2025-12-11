const express = require('express');
const router = express.Router();
const { getAllCategories, getCategoryBySlug ,
   createCategory , updateCategory ,deleteCategory
 } = require('../controllers/category.controller');
const {authentication} = require('../middleware/auth.middleware');
const {authorize} = require('../middleware/role.middleware');

//get all categories
router.get('/',getAllCategories);


//-----------------  Admin Route ------------------------
//get category by id by admin 
router.get('/:slug',authentication ,authorize('admin'), getCategoryBySlug)

//create new category  by admin
router.post('/' ,createCategory)

//update category by id by admin
router.put('/:slug' , authentication , authorize('admin') ,updateCategory)

//soft delete category by admin
router.delete('/:id' , authentication , authorize('admin') , deleteCategory)


module.exports = router;