const mongoose = require('mongoose');
const slugify = require('slugify');

const categorySchema = new mongoose.Schema({
  name:{
    type:String,
    required:true,
    unique:true
  },
  slug: {
    type: String,
    lowercase: true
},
  isDeleted:{ 
      type: Boolean,
      default: false 
    }
},{
  timestamps:true
});


categorySchema.pre('validate' , function (next) {
  if(this.isModified('name')){
       this.slug = slugify(this.name,{
        lower :true,
        strict:true
       });
  }

  // next();
  
})

module.exports =mongoose.model('Category' , categorySchema);



