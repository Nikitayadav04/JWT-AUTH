  const mongoose =require('mongoose');
  const{Schema}= mongoose;

  const userSchema =new Schema({
    name:{
        type:String,
        require:[true, 'user name is Required'],
        minLength:[5,'Nmae must be at least 5 char'],
        maxLength:[50,'Name must be less than 50 char'],
        trim:true
    },
    email:{
        type:String,
        require:[true,'user email is required'],
        unique:true,
        lowercase:true,
        unique:[true,'already registered'],
    },
    password:{
        type:String,
    },
    forgotPasswordToken:{
        type:String
    },
    forgotPasswordExpiryDate:{
        type:Date
    },

    
 

  },{
     timestamps:true
  });

  const userModel =mongoose.model('user',userSchema);
  module.exports=userModel;
