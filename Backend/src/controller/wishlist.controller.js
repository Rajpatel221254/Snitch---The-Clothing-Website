import productModel from "../models/product.model.js";
import wishlistModel from "../models/wishlist.model.js";

export async function addToWishlist(req, res) {
  try {
    const user = req.user;
    const id = req.params.productId;

    const product = await productModel.findById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
        success: false,
      });
    }

    let wishlistProduct = await wishlistModel.findOne({
      $or: [{ productId: id }, { user: user._id }],
    });

    if (wishlistProduct) {
      return res.status(404).json({
        message: "Product already in wishlist",
        success: false,
      });
    }

    wishlistProduct = await wishlistModel.create({
      productId: id,
      user,
    });

    res.status(201).json({
      message: "Product added into wishlist",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error,
    });
  }
}

export async function getWishlistProducts(req, res) {
  const user = req.user;

  let products = await wishlistModel
    .find({ user: user._id })
    .populate("productId")
    .exec();

  if (!products) {
    return res.status(404).json({
      message: "No Product in wishlist",
      success: false,
    });
  }

  res.status(200).json({
    message: "Products fetched succesfully",
    success: true,
    products,
  });
}

export async function deleteWishlistProduct(req, res) {
  const user = req.user;
  const id = req.params.wishlistId;

  const wishlistProduct = await wishlistModel.findById(id);

  if (!wishlistProduct) {
    return res.status(404).json({
      message: "Wishlist Product Not found",
      success: false,
    });
  }

  if(wishlistProduct.user.toString() !== user._id.toString()){
    return res.status(404).json({
        message: "Wishlist Product Not found",
        success: false
    })
  }

  await wishlistModel.findByIdAndDelete(id)

  res.status(200).json({
    message: "Wishlist Product Deleted Succesfully",
    success: true,
  });
}

export async function deleteAllWishlistProduct(req,res) {
  try {
    const user = req.user;
    await wishlistModel.deleteMany({ user: user._id });

    res.status(200).json({
      message: "All product Deleted Successfully",
    });
  } catch (error) {
    res.status(409).json({
      message: "Something went wrong",
      error: error.message
    })
  }
}