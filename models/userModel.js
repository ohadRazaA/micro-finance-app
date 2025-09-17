import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    type: {
        type: String,
        enum: ["user", "admin", "vendor"],
        default: "user"
    },
    loanApplication: { type: mongoose.Schema.Types.ObjectId, ref: 'loans-applications' },
    isVerified: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now() }
});
const userModel = mongoose.model('user', userSchema);
export default userModel;