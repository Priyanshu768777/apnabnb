const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 3000;
const Listing = require("./models/listings.js");
const path = require("path");
const ejsMate = require("ejs-mate")
const methodOverride = require("method-override");
const wrapAsync = require("./utilis/wrapAsync.js");
const ExpressError = require("./utilis/ExpressError.js");
const {listingSchema} = require("./schema.js")
app.set("view engine", "ejs");
app.set("views",path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")))
app.engine("ejs", ejsMate);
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
 
app.listen(port, () =>{
    console.log(`listening on ${port}`)});
app.get("/", (req, res) =>{
    res.send("ROOT CHANNEL")
});


// Index Route
app.get("/listings", async (req, res) =>{
  const AllListings = await  Listing.find({});
    res.render("listings/index.ejs", {AllListings});
    })
//New Route
app.get("/listings/new", (req, res) =>{
res.render("listings/new.ejs")
})
//Create Route
const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body, { abortEarly: false });
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(", ");
    console.log("Validation Error:", errMsg); 
    return next(new ExpressError(400, errMsg)); 
  }
  next();
};

app.post("/listings", validateListing, wrapAsync(async (req, res, next) => {
    
 
    const {title, description, image, price, country, location} = req.body;
    const newListing = new Listing({
        title,
        description,
        image,
        price,
        country,
        location,
    });
    
    await newListing.save();
    res.redirect("/listings");
    
}));
//Show Route
app.get("/listings/:id/edit", async (req, res) =>{
     let {id} = req.params;
    const list = await Listing.findById(id);
    res.render("listings/edit.ejs", {list});
})
//Update Route
app.put("/listings/:id", async (req,res) =>{
    let {id} = req.params;
    let {title, description, image, price, country, location} = req.body;
    await Listing.findByIdAndUpdate(id, {
    title,
    description,
    image,
    price,
    country,
    location,
  });
  res.redirect(`/listings/${id}`)
})
app.delete("/listings/:id", async(req, res) =>{
    let {id} = req.params;
    let deleted = await Listing.findByIdAndDelete(id);
    console.log(deleted)
    res.redirect("/listings")
})
// Route
app.get("/listings/:id",async (req, res) =>{
    let {id} = req.params;
    const ListID = await Listing.findById(id);
    console.log(ListID);
    res.render("listings/show.ejs", {ListID})
})
app.all("*splat", (req, res, next) =>{
    next(new ExpressError(400, "Page not found"))
})
app.use((err, req, res, next) =>{
    let {statusCode = 400, message} = err
    res.status(statusCode).render("error.ejs", {err})
//    res.status(statusCode).send(message);
})

