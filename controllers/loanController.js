import loanApplicationModel from "../models/loanApplicationModel.js";
import userModel from "../models/userModel.js";
import loanCategoryModel from '../models/loanCategoryModel.js'

const createLoanApplicationController = async (req, res) => {
    try {
        const body = req.body
        const loan = await loanApplicationModel.create({...body, user: req.user.id});
        const id = loan.user;
        const loanId = loan._id;
        await userModel.findByIdAndUpdate(id, { loanApplication: loanId }, { new: true });
        res.status(200).json({
            message: "Loan Application Submitted Wait For Admin to Approve",
            status: true,
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error, Try again later', status: false });
    }
};

const getLoanApplicationController = async (req, res) => {
    console.log(req.user);
    const loan = await loanApplicationModel.find({ user: req.user.id });
    res.status(200).json({
        status: true,
        data: loan
    })
}

const getLoanCategoryController = async (req, res) => {
    const { page = 0, limit = 10 } = req.query;
    const loan = await loanCategoryModel.find()
        .skip(page * limit)
        .limit(limit)
    res.status(200).json({
        status: true,
        data: loan
    })
}

export {
    createLoanApplicationController,
    getLoanApplicationController,
    getLoanCategoryController
}