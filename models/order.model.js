const mongoose= require('mongoose');

const orderSchema = new mongoose.Schema({
   user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
   },
   productItem:[
    {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      default: 1
    },
    price: {
      type: Number,
      required: true
    }
    }
   ],
   orderDate:{
    type:Date,
    default:Date.now
   },
   totalPrice:{
    type:Number,
    
   },
  address: {
    type: Object, 
    required: true
  },
   status:{
    type:String,
    enum:['pending','processing',
          'shipping','deliverd',
          'cancled','refused',
          'refund'],
    default :"pending"
  },
  phone:{
    type:Number,
    required:true
  }

},{
   timestamps:true
});

module.exports = mongoose.model('Order', orderSchema);