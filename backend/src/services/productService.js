import Product from "../models/Product.js";

// Get all movies
export const getAllProducts = async (query) => {
  let filter = {};
  if (query.category) {
    filter.category = query.category;
  }
  if (query.search) {
    filter.name = { $regex: query.search, $options: "i" };
  }
  return await Product.find(filter);

  // return await Product.find(filter).populate("createdBy", "name email");
};

// Get movie by id
export const getProductByIdService = async (id) => {
  return await Product.findById(id);
};

// Create movie
export const createProductService = async (data, userId) => {
  return await Product.create({
    ...data,
    createdBy: userId,
  });
};

// Update movie
export const updateProductService = async (id, data) => {
  return await Product.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true,
  });
};

// Delete movie
export const deleteProductService = async (id) => {
  return await Product.findByIdAndDelete(id);
};
