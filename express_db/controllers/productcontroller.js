import Product from "../models/product.js";


class ProductController{
  
static postProduct = (req, res, next) => {
    const title = req.body.title;
    const image = req.file; // Multer adds the file object here
    const price = req.body.price;
    const description = req.body.description;
    const category = req.body.category;

    let imageUrl;
    if (image) {
        imageUrl = image.path; // This is the path to the uploaded file
    } else {
        imageUrl = 'images/default-image.png'; // Default image path if no image is uploaded
    }

    const product = new Product({
        title: title,
        imageUrl: imageUrl,
        price: price,
        description: description,
        category: category,
    });

    product.save()
        .then(result => {
            res.status(201).json({ message: 'Product created successfully!' });
        })
        .catch(err => {
            console.log(err);
            res.status(500).json({ message: 'Creating product failed!' });
        });
};


static fetchalldata=async(req,res)=>
    {
        try{
            const result=await Product.find()
            res.send(result)
        }
        catch(error){
            console.log(error)

        }
        
    }


static GetSingleADocById=async(req,res)=>
        {
           try{
            const result=await Product.findById(req.params.id)
            res.send(result)

           }
           catch(error){
            console.log(error)
           }
        }

    static deleteById=async(req,res)=>
        {
            try{
const result=await  Product.findByIdAndDelete(req.params.id)
res.send("data deleted"+result)
            }

        catch(error){
                console.log(error)
            }
        }

    static updateProduct = async (req, res, next) => {
            const productId = req.body.productId; // Assuming you're passing the product ID to update an existing product
            const title = req.body.title;
            const newImage = req.file; // Multer adds the file object here
            const price = req.body.price;
            const description = req.body.description;
            const category = req.body.category;
          
            try {
              const product = await Product.findById(productId);
          
              if (!product) {
                return res.status(404).json({ message: 'Product not found!' });
              }
          
              let imageUrl;
              if (newImage) {
                imageUrl = newImage.path; // This is the path to the uploaded file
              } else {
                imageUrl = product.imageUrl; // Retain the old image if no new image is uploaded
              }
          
              product.title = title;
              product.imageUrl = imageUrl;
              product.price = price;
              product.description = description;
              product.category = category;
          
              await product.save();
          
              res.status(201).json({ message: 'Product updated successfully!' });
            } catch (err) {
              console.log(err);
              res.status(500).json({ message: 'Updating product failed!' });
            }
          };
          
        


}
export default ProductController
