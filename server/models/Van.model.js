import mongoose from "mongoose";

const locationPointSchema = new mongoose.Schema({
  price:{
    type:Number,
    required:true
  },
  location:{
    type:{
      type:String,
      enum:['Point'],
      required:true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  }
})
const vanSchema = new mongoose.Schema({
  driver:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  registrationNumber:{
    type:String,
    required:true,
  },
  start_location:{
    type:{
      type:String,
      enum:['Point'],
      
    },
    coordinates: {
      type: [Number],
      
    }
  },
  route:{
    type:[locationPointSchema]
  }
},{
  timestamps:true
})

vanSchema.index({ start_location: '2dsphere' });
locationPointSchema.index({ location: '2dsphere' });

export const Van = mongoose.model('Van', vanSchema);
