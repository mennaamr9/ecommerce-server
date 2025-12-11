const Category = require('../models/category.model');
const catchAsync = require('../utillities/catch-async.utils');
const AppError = require('../utillities/app-error.utils');
const slugify = require('slugify');



exports.getAllCategories = catchAsync(async (req, res) => {
  const categories = await Category.find({ isDeleted: false });
  res.status(200).json({ message: 'all categories', data: categories })
});


// exports.getCategoryById =catchAsync(async(req,res)=>{
//   const category = await Category.findById(req.params.id);
//   res.status(200).json({message:'category details' , data:category})
// });

exports.getCategoryBySlug = catchAsync(async (req, res) => {
  const slug = req.params.slug;
  const category = await Category.findOne({ slug });
  if (category) {
    res.status(200).json({ message: `category (${slug}) details `, data: category })
  }
});


exports.createCategory = catchAsync(async (req, res) => {
  console.log("BODY:", req.body);

  const { name, slug } = req.body;
  const category = await Category.create({ name, slug });
  res.status(201).json({ message: 'add new category', data: category })
});


exports.updateCategory = catchAsync(async (req, res) => {

  const { name } = req.body;
  const slug = name ? slugify(name) : undefined;
  const category = await Category.findOneAndUpdate(
    req.param.slug,
    { name, slug },
    { new: true }
  );
  res.status(201).json({ message: 'category updated', data: category })
});


exports.deleteCategory = catchAsync(async (req, res) => {
  await Category.findByIdAndUpdate(req.params.id, { isDeleted: true });
  res.json({ message: "Category soft deleted" });
}); 
