const mongoose = require("mongoose");
const CartModel = require("../models/cart.model");
const { validateAddToCart } = require("../utils/cart.validation");

const addToCart = async (req, res) => {
  // Todo: Validate req.body
  // Use external validation
  const { isValid, message } = validateAddToCart(req.body);
  if (!isValid) {
    return res.status(400).json({
      success: false,
      message,
    });
  }
  const { productId, qty } = req.body;

  // step 1
  // {
  //   _id: asafafafafa,
  //   products: [{productId: 123, qty: 3}, productId: 234, qty: 4],
  //   userId: aaaaaffksfl
  // }
  // step 2
  // {  _id: aafasdf, products: [], userId: asfd }

  /**
   * 1. Check if the user's cart already exits
   *  1.1 If yes, then append the product to products array in document
   *  1.2 If not, proceed to step 2
   * 2 . Create a new cart document for the user
   */

  const cart = await CartModel.findOne({
    userId: req.user._id,
  });

  //   console.log("User =>", req.user);

  if (!cart) {
    // Create new cart
    // step 1
    // Cart Schema => {
    //   _id: asafafafafa,
    //   products: [{productId: 123, qty: 3}, productId: 234, qty: 4],
    //   userId: aaaaaffksfl
    // }

    // REQ BODY => {
    //   "qty": 5,
    //   "productId": "6887aaf25201aea2bd673503"
    // }

    const cartData = {
      products: [
        {
          productId: productId,
          qty: qty,
        },
      ],
      userId: req.user._id,
    };
    await CartModel.create(cartData);
  } else {
    // Update existing cart
  }
  console.log("Cart => ", cart);

  //   await CartModel.create(req.body);

  res.json({
    success: true,
    message: "Cart updated successfully",
  });
};

const cartController = {
  addToCart,
};

module.exports = cartController;
