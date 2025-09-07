const mongoose=require('mongoose');
const Schema=mongoose.Schema;

const User=new Schema({
    firstName:{
        type: String,
        required: true,
        trim: true
    },
    lastName:{
        type: String,
        trim: true
    },
    password:{
        type:String,
        required:true,
        minLength:6
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email']
    }
})

const Accout=new Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true
    },
    balance:{
        type:Number,
        required:true,
    }
})

const AccountModel=mongoose.model('account',Accout)
const UserModel=mongoose.model('users',User);

module.exports={UserModel,AccountModel}