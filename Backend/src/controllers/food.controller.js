const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const likeModel = require("../models/likes.models");
const saveModel = require("../models/save.model");

const { v4: uuid } = require("uuid");

async function createFood(req, res) {
  try {
    console.log("Creating food for partner:", req.foodPartner._id);

    // 1. Upload File
    const fileUploadResult = await storageService.uploadFile(
      req.file.buffer,
      uuid()
    );

    // 2. Create in DB
    const foodItem = await foodModel.create({
      name: req.body.name,
      description: req.body.description,
      video: fileUploadResult.url,
      foodPartner: req.foodPartner._id, // This saves the ID
    });

    // 3. Send Success Response (ONLY ONCE)
    res.status(201).json({
      message: "Food item created successfully",
      food: foodItem,
    });
  } catch (error) {
    console.error("Create Food Error:", error);
    res.status(500).json({ message: "Failed to create food item" });
  }
}

async function getFoodItems(req, res) {
  try {
    
    const foodItems = await foodModel.find({});

    res.status(200).json({
      message: "Food items fetched successfully",
      foodItems: foodItems,
    });
  } catch (error) {
    console.error("Get Food Error:", error);
    res.status(500).json({ message: "Failed to fetch food items" });
  }
}

async function likeFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;

    // FIX 1: Check user existence BEFORE trying to access user._id
    if (!user) {
      return res.status(401).json({ message: "Unauthorized: Please login first" });
    }

    const isAleadyLiked = await likeModel.findOne({
      user: user._id,
      food: foodId
    });

    if (isAleadyLiked) {
      // --- UNLIKE BLOCK ---
      await likeModel.deleteOne({ user: user._id, food: foodId });

      await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });

      return res.status(200).json({
        message: "Food unliked by the user",
        isLiked: false // <--- ADD THIS FLAG
      });

    } else {
      // --- LIKE BLOCK ---
      const like = await likeModel.create({ user: user._id, food: foodId });

      await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } });

      res.status(201).json({
        message: "Food liked successfully",
        like: like,
        isLiked: true // <--- ADD THIS FLAG
      });
    }

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function saveFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;

    // 1. Security Check
    if (!user) {
      return res.status(401).json({ message: "Unauthorized: Please login first" });
    }

    // 2. Check if already bookmarked
    const existingBookmark = await saveModel.findOne({
      user: user._id,
      food: foodId
    });

    if (existingBookmark) {
      // --- REMOVE BOOKMARK ---
      await saveModel.deleteOne({ user: user._id, food: foodId });

      // Optional: Decrement count if you are tracking how many times it was saved
      await foodModel.findByIdAndUpdate(foodId, { $inc: { saveCount: -1 } });

      return res.status(200).json({
        message: "Removed from bookmarks",
        isBookmarked: false // <--- FLAG FALSE
      });

    } else {
      // --- ADD BOOKMARK ---
      const newBookmark = await saveModel.create({ user: user._id, food: foodId });

      // Optional: Increment count
      await foodModel.findByIdAndUpdate(foodId, { $inc: { saveCount: 1 } });

      return res.status(201).json({
        message: "Added to bookmarks",
        bookmark: newBookmark,
        isBookmarked: true // <--- FLAG TRUE
      });
    }

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

async function getSavedFoodItems(req,res){
  const user = req.user;
  try {
    // 1. Security Check
    if (!user) {
      return res.status(401).json({ message: "Unauthorized: Please login first" });
    }   
    const savedItems = await saveModel.find({ user: user._id }).populate('food');

    if (!savedItems || savedItems.length === 0 ) {
      return res.status(200).json({
        message: "No saved food items found",
        savedItems: []
      });
    }
    res.status(200).json({
      message: "Saved food items fetched successfully",
      savedItems: savedItems
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

module.exports = { createFood, getFoodItems , likeFood, saveFood, getSavedFoodItems};


 