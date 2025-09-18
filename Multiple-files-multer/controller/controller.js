const productModel = require('../models/productModel');
const fs = require ('fs')
exports.addProduct = async (req,res) => {
    try {
        //  Extract required fields
        const {productName ,description, quantity,price} = req.body;
        //  check if product aleady exists
        const productExists = await productModel.findOne({ productName })
        if (productExists) {
            return res.status(400).json({
message: `${productName} already Exists, please update quantity instead`
            })
        }
            const files = req.files;
            const imagePaths = files.map((elements)=>elements.path)
            const product = new productModel({
                productName,
                description,
                quantity,
                price,
                images: imagePaths
            })
        await product.save();

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.getAllProducts = async (req,res) => {
    try {
        const allProducts = await productModel.find()
        res.status(200).json({
            message: `All product available and total is : ${allProducts.length}`,
            data: allProducts
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
exports.getOneProduct = async (req,res) => {
    try {
        const productId = req.params.id;
        const product = await productModel.findById(productId);
        if(!product) {
            return res.status(404).json({
                message: 'Product not found'
            })
        }
        res.status(200).json({
            message:'Product found',
            data: product
        })
        
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

exports.updateProduct = async (req,res) => {
    try {
        const {productName, description, quantity, price} = req.body;
        const productId = req.params.id;
        const product = await productModel.findById(productId);
        if (!product) {
            return res.status(404).json({
                message:'Product not found'
            })
        };
        const data = {
            productName: productName || product.productName,
            description: description || product.description,
            quantity: quantity || product.quantity,
            price: price || product.price,
            images: product.images
        };
        const oldFilePaths = product.images

        const imagePaths = req.files.map((element) => element.path)
        if (req.files && req.files[0]) {
             oldFilePaths.forEach((element) => {
                const fileCheck = fs.existsSync(element)
                if (fileCheck) {
                    fs.unlinkSync(element)
                }
             })
             data.images = imagePaths;
        }
        const updatedProduct = await productModel.findByIdAndUpdate(productId, data, {new: true})

        res.status(200).json({
            message: 'Product updated Succesfully',
            data: updatedProduct
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}
exports.updateProductImage = async (req, res) => {
  try {
    const { id } = req.params;
    const { productName, description, quantity, price } = req.body;

    const product = await productmodel.findById(id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const data = {
      productName: productName || product.productName,
      description: description || product.description,
      quantity: quantity || product.quantity,
      price: price || product.price,
      images: product.images,
    };

    if (req.files && req.files.length > 0) {
      const imagePaths = req.files.map((file) => file.path);
      data.images = [...product.images, ...imagePaths];
    }

    // Update the product
    const updatedProduct = await productmodel.findByIdAndUpdate(id, data, {
      new: true,
    });

    res.status(200).json({
      message: "Product updated",
      data: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};