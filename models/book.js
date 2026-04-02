const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const BookSchema = new Schema({
  title: { type: String, required: true },
  author: { type: Schema.ObjectId, ref: "Author", required: true },
  summary: { type: String, required: true },
  isbn: { type: String, required: true },
  genre: [{ type: Schema.ObjectId, ref: "Genre" }],
  comment: { type: String, required: true },
  image: { data: Buffer, contentType: String},
  ratings: [{ type: Number, min: 1, max: 5 }]
});

// Virtual for this book instance URL.
BookSchema.virtual("url").get(function () {
  return "/catalog/book/" + this._id;
});

// Export model.
module.exports = mongoose.model("Book", BookSchema);
