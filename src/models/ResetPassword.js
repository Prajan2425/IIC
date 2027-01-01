import mongoose from "mongoose";

const resetPasswordSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        required: [true, "User Id is required."],
        index: true,
    },
   
    tokenHash: {
        type: String,
        required: [true, "Reset password token is required."],
    },
    createdAt: {
        type: Date,
        default: Date.now,
        immutable: true,
    },
    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 60 * 60 * 1000), 
        immutable: true,
        index: { expires: 0 }, 
    },
    isUsed: {
        type: Boolean,
        default: false,
    },
});

export default mongoose.model("ResetPassword", resetPasswordSchema);
