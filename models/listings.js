const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const allList = new Schema({
    title: {
        type: String,
        required: true,
        maxLength: 100,
        validations: true,
    },
    description: String,
    image: {
        type: String,
        set:(v) => v === ""
            ? "https://unsplash.com/photos/kids-leaping-across-hay-bales-KGl7-EBJzOo"
            : typeof v === "object" && v !== null
                ? v.url
                : v
    },
    price: {
        type: Number,
    },
    location: String,
    country: String
})
const Listing = mongoose.model("Listing", allList);
module.exports = Listing