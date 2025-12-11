const Product = require('../models/product.model');
const catchAsync = require('../utillities/catch-async.utils');
const AppError = require('../utillities/app-error.utils');
const categoryModel = require('../models/category.model');
const subcategoryModel = require('../models/subCategory.model');
const slugify = require('slugify');




exports.getAllProducts =catchAsync(async(req,res)=>{
  const products = await Product.find({ isDeleted: false }).populate("category").populate("subCategory");
  res.status(200).json({message:'all products' , data:products})
});


// exports.getProductById =catchAsync(async(req,res)=>{
//   const product = await Product.findById(req.params.id);
//   res.status(200).json({message:'the product details' , data:product})
// }); 

exports.getProductBySlug = catchAsync(async(req,res)=>{
    const slug = req.params.slug;
    const product = await Product.findOne({slug});
    if(product){
      res.status(200).json({message:`product (${slug}) details ` , data:product})
    }
})


exports.createProduct = catchAsync(async(req,res)=>{

      const {name, desc , price , stock , slug , isActive , category ,subCategory} = req.body; 
      const Image = req.file.filename;
      const categoryParent = await categoryModel.findById(category);
      if(!categoryParent){
        return res.status(404).json({message:"Category not found"})
      }

      const subCategoryParent = await subcategoryModel.findById(subCategory);
      if(!subCategoryParent){
        return res.status(404).json({message:"subCategory not found"})
      }
      
      const product = await Product.create({name, desc , price , Image , stock , slug , isActive , category ,subCategory});
      res.status(201).json({message:'add new product', data:product})
});


exports.getPaginatedProducts=catchAsync((req,res)=>{
   res.status(200).json(res.paginateResult);
})



exports.updateProduct = catchAsync(async(req,res)=>{

      const {name, desc , price , stock , isActive , category ,subCategory} = req.body; 
      const Image = req.file.filename;
      const slug = name ? slugify(name) : undefined;
      
      const updatedProduct = await Product.findOneAndUpdate(
         req.param.slug,
        {name, desc , price , stock, Image , slug , isActive , category ,subCategory},
        {new: true}
      );
      res.status(201).json({message:'product updated', data:updatedProduct})
});


exports.deleteProduct = catchAsync(async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, { isDeleted: true });
  res.json({ message: "product soft deleted" });
}); 

