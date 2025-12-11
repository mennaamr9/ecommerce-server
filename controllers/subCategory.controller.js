const subCategory = require('../models/subCategory.model');
const catchAsync = require('../utillities/catch-async.utils');
const AppError = require('../utillities/app-error.utils');
const categoryModel = require('../models/category.model');
const slugify = require('slugify');


exports.getAllSubCategories =catchAsync(async(req,res)=>{
  const subCategories = await subCategory.find({ isDeleted: false }).populate("category" , "name" );
  res.status(200).json({message:'all subCategories' , data:subCategories})
});


// exports.getSubCategoryById =catchAsync(async(req,res)=>{
//   const subcategory = await subCategory.findById(req.params.id);
//   res.status(200).json({message:'subcategory details' , data:subcategory})
// }); 


exports.getSubCategoryBySlug = catchAsync(async(req,res)=>{
    const slug = req.params.slug;
    const subcategory = await subCategory.findOne({slug});
    if(subcategory){
      res.status(200).json({message:`subcategory (${slug}) details ` , data:subcategory})
    }
});

exports.createSubCategory = catchAsync(async(req,res)=>{

      const {name, slug , category} = req.body; 
      const categoryParent = await categoryModel.findById(category);
      if(!categoryParent){
        return res.status(404).json({message:"Category not found"})
      }
      
      const subcategory = await subCategory.create({name, slug , category});
      res.status(201).json({message:'add new subCategory', data:subcategory})
});


exports.updateSubCategory = catchAsync(async(req,res)=>{

      const {name , category} = req.body; 
      const slug = name ? slugify(name) : undefined;
      const subcategory = await subCategory.findOneAndUpdate(
         req.param.slug,
        {name, slug , category},
        {new: true}
      );
      res.status(201).json({message:'subcategory updated', data:subcategory})
});


exports.deleteSubCategory = catchAsync(async (req, res) => {
  await subCategory.findByIdAndUpdate(req.params.id, { isDeleted: true });
  res.json({ message: "subcategory soft deleted" });
}); 

