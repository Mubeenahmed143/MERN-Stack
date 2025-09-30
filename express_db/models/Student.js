import mongoose from 'mongoose';


const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required:true
    
  },
  age: {
    type: String,
    required:true
    
  },
  fee: {
    type: String,
    required: true
  }

});


//student k name sy table banyega s laga kr

const StudentModel = mongoose.model('student', StudentSchema);
export default StudentModel