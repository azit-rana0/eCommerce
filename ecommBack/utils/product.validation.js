// validations/product.validation.js

const validateCreateProduct = (data) => {
  const {
    title,
    description,
    price,
    discountPercentage,
    rating,
    stock,
    brand,
    category,
    thumbnail,
    images,
  } = data;

  if (!title || typeof title !== "string") {
    return {
      isValid: false,
      message: "Title is required and must be a string",
    };
  }

  if (!description || typeof description !== "string") {
    return {
      isValid: false,
      message: "Description is required and must be a string",
    };
  }

  if (
    price === undefined ||
    typeof price !== "number" ||
    price < 0 ||
    price > 99999
  ) {
    return {
      isValid: false,
      message: "Price must be a number between 0 and 99999",
    };
  }

  if (
    discountPercentage !== undefined &&
    typeof discountPercentage !== "number"
  ) {
    return { isValid: false, message: "Discount Percentage must be a number" };
  }

  if (rating !== undefined && typeof rating !== "number") {
    return { isValid: false, message: "Rating must be a number" };
  }

  if (stock === undefined || typeof stock !== "number" || stock < 0) {
    return {
      isValid: false,
      message: "Stock is required and must be a non-negative number",
    };
  }

  if (!brand || typeof brand !== "string") {
    return {
      isValid: false,
      message: "Brand is required and must be a string",
    };
  }

  if (!category || typeof category !== "string") {
    return {
      isValid: false,
      message: "Category is required and must be a string",
    };
  }

  if (!thumbnail || typeof thumbnail !== "string") {
    return {
      isValid: false,
      message: "Thumbnail is required and must be a string",
    };
  }

  if (
    !Array.isArray(images) ||
    images.length === 0 ||
    !images.every((img) => typeof img === "string")
  ) {
    return {
      isValid: false,
      message: "Images must be a non-empty array of strings",
    };
  }

  return { isValid: true };
};

module.exports = { validateCreateProduct };
