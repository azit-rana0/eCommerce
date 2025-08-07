const mongoose = require("mongoose");

const validateAddToCart = (data) => {
  const { productId, qty } = data;

  if (!productId || !mongoose.Types.ObjectId.isValid(productId)) {
    return {
      isValid: false,
      message: "Invalid or missing productId",
    };
  }

  if (qty === undefined || typeof qty !== "number" || qty < 1) {
    return {
      isValid: false,
      message: "Invalid or missing qty",
    };
  }

  return {
    isValid: true,
  };
};

module.exports = {
  validateAddToCart,
};
