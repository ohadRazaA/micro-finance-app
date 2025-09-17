import loanCategoryModel from "../models/loanCategoryModel.js";
import loanApplicationModel from "../models/loanApplicationModel.js";

const getAllApplications = async (req, res) => {
    try {
        const { page = 0, limit = 10 } = req.query;
        const data = await loanApplicationModel.find()
        .skip(page * limit).
        limit(limit)
        res.json({
            data,
            message: "fetch all applications",
            status: true
        })


    } catch (error) {
        res.json({
            message: error.message,
            status: false
        })
    }
}

const getAnApplicationController = async (req, res) => {
    const loan = await loanApplicationModel.findById(req.params.id);
    res.status(200).json({
        status: true,
        data: loan
    })
}

const addLoanCategoryController = async (req, res) => {
    try {
        const body = req.body
        await loanCategoryModel.create(body);
        res.status(200).json({
            message: "A Category Added Successfully",
            status: true,
        })
    } catch (error) {
        res.status(500).json({ message: 'Server error, Try again later', status: false });
    }
}


export {
    getAllApplications,
    addLoanCategoryController,
    getAnApplicationController
}