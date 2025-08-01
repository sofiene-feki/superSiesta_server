const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    Title: { type: String, required: true },
    slug: { type: String, unique: true, lowercase: true, index: true },
    Description: { type: String, required: true },
    Price: { type: Number, required: true },
    Image: { type: String }, // you may consider removing if using media array
    Quantity: { type: Number, required: true },
    sold: { type: Number, default: 0 },
    isProductOfTheYear: { type: Boolean, default: false },

    colors: [
      {
        label: { type: String },
        value: { type: String },
      },
    ],

    sizes: [
      {
        label: { type: String },
        price: { type: String },
      },
    ],

    Brand: { type: String },
    Category: { type: String },
    subCategory: { type: String },

    ficheTech: [
      {
        label: { type: String },
        value: { type: String },
      },
    ],

    pdf: { type: String },
    video: { type: String },

    media: [
      {
        type: {
          type: String,
          required: true,
          enum: ["image", "video"],
        },
        src: {
          type: String,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);
