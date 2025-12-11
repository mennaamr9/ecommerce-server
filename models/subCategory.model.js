const mongoose = require('mongoose');
const slugify = require('slugify');

const subCategorySchema = new mongoose.Schema({
  name:{
    type:String,
    required:true,
    unique:true
  },
 slug: {
    type: String,
    lowercase: true
  },
  category:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Category',
    required:true 
  },
  isDeleted:{ 
      type: Boolean,
      default: false 
    }
},{
  timestamps:true
});

subCategorySchema.pre('validate' , function (next) {
  if(this.isModified('name')){
       this.slug = slugify(this.name,{
        lower :true,
        strict:true
       });
  }

  // next();
  
})

module.exports =mongoose.model('subCategory' , subCategorySchema)