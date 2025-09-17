import mongoose from 'mongoose';

const loanSchema = new mongoose.Schema({
    name: String,
    description: String,
    image: String,
    subCategories: [
        {
            name: String,
            description: String,
        }
    ],
});

const loanCategoryModel = mongoose.model('loans-category', loanSchema);

export default loanCategoryModel;