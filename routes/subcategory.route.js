const express = require('express');
const router = express.Router();
const { getAllSubCategories, getSubCategoryBySlug,
  createSubCategory, updateSubCategory, deleteSubCategory
} = require('../controllers/subCategory.controller');
const { authentication } = require('../middleware/auth.middleware');
const { authorize } = require('../middleware/role.middleware');


//get all subcategories (puublic Route)
router.get('/', getAllSubCategories);


//-----------------  Admin Route ------------------------
//get subcategory by id by admin 
router.get('/:slug', authentication, authorize('admin'), getSubCategoryBySlug)

//create new subcategory  by admin
router.post('/', createSubCategory)

//update subcategory by id by admin
router.put('/:id', authentication, authorize('admin'), updateSubCategory)

//soft delete subcategory by admin
router.delete('/:id', authentication, authorize('admin'), deleteSubCategory)


module.exports = router;