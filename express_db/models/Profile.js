import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const profileSchema  = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
         ref: 'User', 
         required: true
    },
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
   age: {
        type: Number,
        required: true
    },

});


const ProfileModel = mongoose.model('Profile', profileSchema);
export default ProfileModel





