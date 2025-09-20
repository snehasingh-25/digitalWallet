const express = require("express");
const router = express.Router();
const { z } = require('zod');
const {UserModel,AccountModel} =require("../db")
const jwt = require('jsonwebtoken');
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;
const bcrypt = require('bcrypt');
const { authMiddleware } = require("../middleware");

const signupSchema = z.object({
    firstName: z.string(),
    lastName: z.string(),
    email: z.email({ message: "Please enteer a valid email" }),
    password: z.string()
})

router.post('/signup', async (req, res) => {
    const parsedData=signupSchema.safeParse(req.body);
    if(!parsedData.success){
        return res.json({
            message:"Incorrect format",
            error:parsedData.error
        })
    }
    const {firstName,lastName,email,password}=req.body;

    if(!firstName || !email || !password){
        return res.json({
            message:"All fields are required"
        })
    }
    try{
        const hashedPassword=await bcrypt.hash(password,5);
        const dbUser=await UserModel.create({
            firstName,lastName,email,password: hashedPassword
        })
        const userId=dbUser._id;

        await AccountModel.create({
            userId,
            balance:1+Math.random()*10000
        })

        const token=jwt.sign({
            userId:dbUser._id
        },JWT_SECRET);

        res.status( 201).json({
            message:"User signed up successfully",
            token:token
        })
    }
    catch(error){
        return res.status(409).json({
            message:"Email ID already registered"
        })
    }
})

const signinSchema=z.object({
    email:z.email({
        message:"Please enter a valid email"
    }),
    password:z.string()
})

router.post("/signin",async (req,res)=>{
    const parsedBody=signinSchema.safeParse(req.body);

    if(!parsedBody.success){
        return res.status(401).json({
            message:"Invalid EmailId"
        })
    }

    const {email,password}=req.body;
    if(!email || !password){
        return res.json({
            message:"All fields are required"
        })
    }

    const dbUser=await UserModel.findOne({
        email
    });

    if(!dbUser){
        return res.status(403).json({
            message:"User do not exist"
        })
    }

    const comparePassword= await bcrypt.compare(password,dbUser.password);

    if(!comparePassword){
        return res.status(401).json({
            message:"Invalid credentials"
        })
    }

    const token= jwt.sign({
        userId:dbUser._id
    },JWT_SECRET)
    res.json({
        message:"User signed in successfully",
        token
    })
})

const updateBodySchema=z.object({
    password:z.string().optional(),
    firstName:z.string().optional(),
    lastName:z.string().optional()
})

router.put("/profile", authMiddleware,async(req,res)=>{
    const parsedData=updateBodySchema.safeParse(req.body);
    if(!parsedData.success){
        return res.status(401).json({
            message:"Error while updating"
        })
    }

    await UserModel.updateOne({
        _id:req.userId
    },{
        $set:req.body
    })

    res.json({
        message:"updated"
    })
})

router.get('/profile',authMiddleware, async(req,res)=>{
    const user=await UserModel.findById(req.userId);
    if(!user){
        return res.status(404).json({
            message:"User not found"
        })
    }
    res.json({
        firstName:user.firstName,
        lastName:user.lastName,
        email:user.email
    })
})

router.get('/bulk',authMiddleware, async (req,res)=>{
    const filter=req.query.filter || "";
    const users=await UserModel.find({
        $or:[
            {
                firstName:{
                    $regex:filter,
                    $options:"i"
                }
            },{
                lastName:{
                    $regex:filter,
                    $options:"i"
                }
            }
        ]
    })

    res.json({
        user:users.map(user=>({
            email:user.email,
            firstName:user.firstName,
            lastName:user.lastName,
            _id:user._id
        }))
    })
})

module.exports = router;