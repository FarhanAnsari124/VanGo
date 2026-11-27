import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true,
  },
  email:{
    type:String,
    required:true,
    unique:true
  },
  phone:{
    type:String,
    required:true
  },
  password:{
    type:String,
    required:true,
  },
  role:{
    type:String,
    enum:['User','Driver','Admin']
  },
  location:{
    type:{
      type:String,
      enum:['Point'],
      
    },
    coordinates: {
      type: [Number],
    }
  }
},{
  timestamps:true
})

userSchema.index({ location: '2dsphere' });

export const User = mongoose.model('User', userSchema);
