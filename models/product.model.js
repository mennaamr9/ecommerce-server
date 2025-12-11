const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema({
    name:{
       type:String,
       required:true
    },
    desc:{
      type:String
    },
    price:{
       type:Number,
       required:true
    },
    Image:{
        type:String
    },
    stock:{
      type:Number,
      default:true
    },
    slug:{
      type :String,
      lowercase:true
    },
    isActive:{
      type:Boolean,
      default:true
    },
    category:{
      type:mongoose.Schema.Types.ObjectId,
      ref:'Category',
      required:true 
    },
    subCategory:{
      type:mongoose.Schema.Types.ObjectId,
      ref:'subCategory',
      required:true 
    },
    isDeleted:{ 
      type: Boolean,
      default: false 
    }
},{
  timestamps:true
});

productSchema.pre('validate' , function (next) {
  if(this.isModified('name')){
       this.slug = slugify(this.name,{
        lower :true,
        strict:true
       });
  }

  // next();
  
})

module.exports = mongoose.model('Product', productSchema);


