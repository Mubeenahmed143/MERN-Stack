//import StudentModel from "../models/Student.js";

import StudentModel from "../models/Student.js";

class StudentController{


    static mess=(req,res)=>{
        res.json({message:"i am front end connected with backend"});
    }


    // static CreateDoc = (req, res) => {
    //     StudentModel.create(req.body)
    //       .then(student => res.json({ msg: 'Book added successfully' }))
    //       .catch(err => res.status(400).json({ error: 'Unable to add this book' }));
    //   };
    
static CreateDoc=async(req,res)=>{
   try{
    const  {name,age,fee} =req.body
    const doc=new StudentModel({
name:name,
age:age,
fee:fee

    })
const result=await doc.save()
res.status(201).send(result) }
  catch(error){
    console.log(error)
  }
}


static GetAllDoc=async(req,res)=>
    {
        try{



// const result=await StudentModel.find().select({name:1,age:1})

// const result=await StudentModel.find().limit(4)
// const result=await StudentModel.find().skip(1)
// const result=await StudentModel.find().sort({age:1})

// const result=await StudentModel.find({},{name:1,age:1},{limit:5,skip:1})

            const result=await StudentModel.find()
            res.send(result)
        }
        catch(error){
            console.log(error)

        }
        
    }


    static GetSingleADocById=async(req,res)=>
        {
           try{
            const result=await StudentModel.findById(req.params.id)
            res.send(result)

           }
           catch(error){
            console.log(error)
           }
        }
        
    //     static updateDocById = async (req, res) => {
    //         try {
    //           // Get the document ID from the URL parameters
    //           const id = req.params.id;
              
    //           // Find the document by ID and update it with the data from req.body
    //           // Set the 'new' option to true to return the updated document
    //           const result = await StudentModel.findByIdAndUpdate(id, req.body);
          
             
          
    //           // Send the updated document as the response
    //           res.send(result);
    //         } catch (error) {
    //           // Log the error and send a 400 status with the error message
    //           console.log(error);
             
    //         }
    //       };    
        
     static updateDocById=async(req,res)=>{
           try{
        const id = req.params.id;
            const result=await StudentModel.findByIdAndUpdate(id,req.body)
            res.send(result)
           }
           catch(error){
            console.log(error)
            res.status(400).send({ error: error.message });

           }
        }
        
static deleteDocById=async(req,res)=>
        {
            try{
const result=await  StudentModel.findByIdAndDelete(req.params.id)
res.send("data deleted"+result)
            }

        catch(error){
                console.log(error)
            }
        }



}


export default StudentController