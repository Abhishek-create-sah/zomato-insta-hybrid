const userModel = require("../models/user.model");
const foodPartnerModel = require("../models/foodpartner.model");
const bcrypt = require("bcryptjs"); 
const jwt = require("jsonwebtoken"); 

// ---------------------------
// 1. REGISTER USER
// ---------------------------
async function registerUser(req, res) {
  try {
    const { fullName, email, password } = req.body;

    // FIX: Validate Input
    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const isUserAlreadyExist = await userModel.findOne({ email });

    if (isUserAlreadyExist) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      fullName,
      email,
      password: hashedPassword,
    });

    const token = jwt.sign({ id: user._id, }, process.env.JWT_SECRET);

    res.cookie("token", token,);

    res.status(201).json({
      message: "User created successfully",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName
      }
    });
  } catch (error) {
    console.log("Register User Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

// ---------------------------
// 2. LOGIN USER
// ---------------------------
async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    // FIX: Validate Input
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id,}, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
      message: "User logged in successfully",
      user: {
        _id: user._id,
        email: user.email,
        fullName: user.fullName
      }
    });
  } catch (error) {
    console.log("Login User Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

// ---------------------------
// 3. LOGOUT USER
// ---------------------------
async function logoutUser(req, res) {
  res.clearCookie("token");
  res.status(200).json({ message: "User logged out successfully" });
}

// ---------------------------
// 4. REGISTER FOOD PARTNER
// ---------------------------
async function registerFoodPartner(req, res) {
  console.log("Register Food Partner");
  try {
    const { name, email, password, contactName, phone, address } = req.body;

    // FIX: Validate Input
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields (name, email, password) are required" });
    }

    const isFoodPartnerAlreadyExist = await foodPartnerModel.findOne({ email });

    if (isFoodPartnerAlreadyExist) {
      return res.status(400).json({ message: "Food partner already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const foodPartner = await foodPartnerModel.create({
      name,
      email,
      password: hashedPassword,
      contactName,
      phone,
      address
    });

    const token = jwt.sign({ id: foodPartner._id,} , process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
      message: "Food partner created successfully",
      foodPartner: {
        _id: foodPartner._id,
        email: foodPartner.email,
        name: foodPartner.name,
        address: foodPartner.address,
        contactName: foodPartner.contactName,
        phone: foodPartner.phone,
      }
    });

  } catch (error) {
    console.log("Register Food Partner Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

// ---------------------------
// 5. LOGIN FOOD PARTNER
// ---------------------------
async function loginFoodPartner(req, res) {
  try {
    const { email, password } = req.body;

    // FIX: Validate Input
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const foodPartner = await foodPartnerModel.findOne({ email });

    if (!foodPartner) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, foodPartner.password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: foodPartner._id, }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
      message: "Food partner logged in successfully",
      foodPartner: {
        _id: foodPartner._id,
        email: foodPartner.email,
        name: foodPartner.name
      }
    });
  } catch (error) {
    console.log("Login Food Partner Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

// ---------------------------
// 6. LOGOUT FOOD PARTNER
// ---------------------------
function logoutFoodPartner(req, res) {
  res.clearCookie("token");
  res.status(200).json({ message: "Food partner logged out successfully" });
}

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerFoodPartner,
  loginFoodPartner,
  logoutFoodPartner
};