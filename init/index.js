const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listings.js")
const MONGO_URL = "mongodb://127.0.0.1:27017/apnabnb"
main().then(() =>{
    console.log("CONNECTED TO DB")
 } )
 .catch(err =>{
    console.log(err)
 });
 async function main(){
    await mongoose.connect(MONGO_URL)
 }

const data = async () => {
    for (const listing of initData.data) {
        await Listing.updateOne(
            { title: listing.title },
            {
                $set: {
                    description: listing.description,
                    image: listing.image.url,
                    price: listing.price,
                    location: listing.location,
                    country: listing.country
                }
            },
            { upsert: true }
        );
    }
    console.log("sample saved")
}
data();