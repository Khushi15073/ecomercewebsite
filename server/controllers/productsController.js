import Products from "../models/productsModel.js";

async function  getProductData(req, res) {
  try {
    const data = await Products.find({});
    return res.status(200).json({ Products: data });
  } catch (error) {
    console.log("error in getProductData ", error);
    return res.status(500).json({
      msg: "Something went wrong",
    });
  }
}

async function postData(req, res) {
  try {
      const {
      title,
      description,
      price,
      rating,
      category,
      brand,
       bestseller = false 
    } = req.body;
    const productCreated = await Products.create({
      title,
      description,
      price,
      rating,
      category,
      brand,
      bestseller,
    });
    return  res.status(201).json({
        productCreated:productCreated
    })
  } catch (error) {
    console.log(error);
     return res.status(500).json({ msg: "something went wrong" });
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    const deletedProduct = await Products.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ msg: "Product not found" });
    }

    return res.status(200).json({
      msg: "Product deleted successfully",
      deletedProduct,
    });
  } catch (error) {
    console.log("error in deleteProduct", error);
    return res.status(500).json({ msg: "Something went wrong" });
  }
}
async function getSingleProduct(req, res) {
  try {
    const { id } = req.params;

    const product = await Products.findById(id);

    if (!product) {
      return res.status(404).json({ msg: "Product not found" });
    }

    return res.status(200).json({ Products });
  } catch (error) {
    console.log("error in getSingleProduct", error);
    return res.status(500).json({ msg: "Something went wrong" });
  }
}



export { getProductData , postData,deleteProduct,getSingleProduct};
