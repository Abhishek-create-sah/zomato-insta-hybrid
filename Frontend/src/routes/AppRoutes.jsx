import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import UserLogin from "../routes/UserLogin";
import UserRegister from "./UserRegister";
import PartnerLogin from "./PartnerLogin";
import PartnerRegister from "./PartnerRegister";
import Home from "../pages/general/Home";
import CreateFood from "../pages/food-partner/CreateFoodPartner";
import Profile from "../pages/food-partner/Profile";
import SavePage from "../pages/general/Saved";

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* User Routes */}
        <Route path="/user/register" element={<UserRegister />} />
        <Route path="/user/login" element={<UserLogin />} />

        {/* Restaurant Partner Routes */}
        <Route path="/food-partner/register" element={<PartnerRegister />} />
        <Route path="/food-partner/login" element={<PartnerLogin />} />
        <Route path="/" element={<Home/>} />
        <Route path="/create-food" element={<CreateFood/>} />
        <Route path="/food-partner/:id" element={<Profile />} />
        <Route path="/save" element={<SavePage />} />

        {/* 404 Fallback */}
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;