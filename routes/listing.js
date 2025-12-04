const express=require("express");
const router=express.Router();
const Listing=require("../models/listing.js");
const wrapAsync=require("../utils/wrapAsync.js");
 const {isLoggedIn,isOwner,validateListing} =require("../middleware.js");
const listingController=require("../controllers/listings.js");
const multer= require("multer");
const {storage}=require("../cloudConfig.js");
const upload=multer({storage});

// Show all listings + Create new listing
router.route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
   
    wrapAsync(listingController.createListing)
  );

// Render New Listing Form
router.get("/new", isLoggedIn, listingController.renderForm);

router.route("/:id")
.get( isLoggedIn, wrapAsync(listingController.showListing))
.delete(isOwner,isLoggedIn,wrapAsync(listingController.destroy))
.post(isOwner,isLoggedIn, upload.single('listing[image]'),validateListing,wrapAsync(listingController.update));



router.get("/:id/edit", isOwner,isLoggedIn,wrapAsync(listingController.edit));




module.exports=router;