import mongoose from 'mongoose';

const loanSchema = new mongoose.Schema({
    fullName: String,
    cnic: String,
    email: String,
    loanAmount: Number,
    loanPeriod: Number,
    initialDeposit: Number,
    remainingAmount: Number,
    monthlyInstallment: Number,
    firstGuarantorName: String,
    firstGuarantorEmail: String,
    firstGuarantorCNIC: String,
    firstGuarantorImageUrl : String,
    secondGuarantorName: String,
    secondGuarantorEmail: String,
    secondGuarantorCNIC: String,
    secondGuarantorImageUrl : String,
    category: String,
    subCategory: String,
    categoryId: {type: mongoose.Schema.Types.ObjectId, ref: 'loans-category' } ,
    user: {type: mongoose.Schema.Types.ObjectId, ref: 'user' } ,
    isApproved: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }
});

const loanApplicationModel = mongoose.model('loans-applications', loanSchema);

export default loanApplicationModel;