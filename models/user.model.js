const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    minlength: [3, "Name must be at least 3 characters"],
    maxlength: [30, "Name must not exceed 30 characters"]
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"]

  },
  password: {
    type: String,
    required: true,
    minlength: [6, "Password must be 6 characters or more"],
  },
  // phone: {
  //   type: Number,
  //   required: true,
  //   match: [/^[0-9]{11}$/, "Phone number must be 11 digits"]
  // },
  role: {
    type: String,
    enum: ['admin', 'user'],
    default: "user"
  },
  addresses: [{
    city: String,
    street: String,
    phone:{
      type:String,
      match: [/^[0-9]{11}$/, "Phone number must be 11 digits"]
    },
    isDefault: {
      type: Boolean,
      default: false
    },
    isDeleted: {
      type: Boolean,
      default: false
    }
  }],
}, {
  timestamps: true
});

userSchema.pre('save', async function () {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 12)
  }
  // return next()
})


userSchema.methods.correctPassword = async function (inputPassword) {
  return await bcrypt.compare(inputPassword, this.password)
}

module.exports = mongoose.model('User', userSchema)