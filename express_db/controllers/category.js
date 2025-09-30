import catModel from "../models/category.js";


class categoryController{

 
    // static getCategories=async(req,res)=>{
    //     catModel.find()
    //     .then(categories => {
    //         res.status(200).json(categories);
    //     })
    //     .catch(err => {
    //         res.status(500).json({ message: 'Fetching categories failed!' });
    //     });
    //  }   




    static CreateDoc = (req, res) => {
        catModel.create(req.body)
          .then(categories => res.json({ msg: 'Category added successfully' }))
          .catch(err => res.status(400).json({ error: 'Unable to add this Category' }));
      };

      
//data agr direct json m save ho tw create lgta ha wrna .save lgta ha



static Singlecat = async (req, res) => {
   
    try{

        const result=await catModel.findById(req.params.id)
        console.log(result)
        res.send(result)
    }
    catch(error){
        console.log(error)

    }




  };


static getCategories=async(req,res)=>
    {
        try{

            const result=await catModel.find()
            res.send(result)
        }
        catch(error){
            console.log(error)

        }
        
    }
   
        
static updateDocById=async(req,res)=>{
           try{
        const id = req.params.id;
            const result=await catModel.findByIdAndUpdate(id,req.body)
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
const result=await  catModel.findByIdAndDelete(req.params.id)
res.send("data deleted"+result)
            }

        catch(error){
                console.log(error)
            }
        }



}


    export default categoryController;