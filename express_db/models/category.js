import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const categorySchema = new Schema({
    name: {
        type: String,
        required: true
    }
});



const catModel = mongoose.model('Category', categorySchema);
export default catModel