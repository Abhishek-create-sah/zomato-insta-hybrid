const foodPartnerModel = require("../models/foodpartner.model"); 
const foodModel = require("../models/food.model");

async function getFoodPartnerById(req, res) {
  try {
    // 1. Match the variable name to the route '/:id'
    const { id } = req.params; 

    const foodPartner = await foodPartnerModel.findById(id);
    const foodItemsByFoodPartner = await foodModel.find({ foodPartner: id });

    if (!foodPartner) {
      return res.status(404).json({ message: "Food Partner not found" });
    }
    
    res.status(200).json({ 
      message: "Food Partner fetched successfully",
      foodPartner: {
        ...foodPartner.toObject(),
        videos: foodItemsByFoodPartner 
      }
    });

  } catch (error) {
    console.log("Get Food Partner By ID Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = {
  getFoodPartnerById
}