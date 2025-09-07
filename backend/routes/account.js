const express = require("express");
const router = express.Router();
const { z } = require('zod');
const {UserModel,AccountModel} =require("../db")
const jwt = require('jsonwebtoken');
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;
const bcrypt = require('bcrypt');
const { authMiddleware } = require("../middleware");
const { default: mongoose } = require('mongoose');

router.get("/balance",authMiddleware, async(req,res)=>{
    const account=await AccountModel.findOne({
        userId:req.userId
    })

    res.json({
        balance:account.balance
    })
})

router.post("/transfer", authMiddleware, async (req, res) => {
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const { amount, to } = req.body;

        if (!amount || amount <= 0) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: "Invalid transfer amount" });
        }

        const account = await AccountModel.findOne({ userId: req.userId }).session(session);

        if (!account || account.balance < amount) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: "Insufficient balance" });
        }

        const toAccount = await AccountModel.findOne({ userId: to }).session(session);

        if (!toAccount) {
            await session.abortTransaction();
            session.endSession();
            return res.status(400).json({ message: "Invalid account" });
        }

        // Perform the transfer
        await AccountModel.updateOne(
            { userId: req.userId },
            { $inc: { balance: -amount } }
        ).session(session);

        await AccountModel.updateOne(
            { userId: to },
            { $inc: { balance: amount } }
        ).session(session);

        // Commit the transaction
        await session.commitTransaction();
        session.endSession();

        res.json({ message: "Transfer successful" });
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        res.status(500).json({ message: "Transfer failed", error: error.message });
    }
});


module.exports = router;