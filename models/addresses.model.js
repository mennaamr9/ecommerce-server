const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  governorate:{ 
    type: String,
    required: true
   },
  city:{ 
    type: String,
    required: true 
  },
  street:{ 
    type: String, 
    required: true 
  },
  building:{ 
    type: String 
  },
  floor:{ 
    type: String 
  },
  apartment:{ 
    type: String 
  },
  phone:{
    type: String, 
    required: true 
  },
  isDefault: { 
    type: Boolean, 
    default: false 
  },

}, { timestamps: true });

module.exports = mongoose.model("Address", addressSchema);
