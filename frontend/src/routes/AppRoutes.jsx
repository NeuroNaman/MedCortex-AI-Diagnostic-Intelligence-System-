import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home/Home";
import DiseasePrediction from "../pages/DiseasePrediction/DiseasePrediction";
import HeartRisk from "../pages/HeartRisk/HeartRisk";
import Alzheimer from "../pages/Alzheimer/Alzheimer";
import Medibot from "../pages/Medibot/Medibot";
import DrugRecommendation from "../pages/DrugRecommendation/DrugRecommendation";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/disease" element={<DiseasePrediction />} />
      <Route path="/heart" element={<HeartRisk />} />
      <Route path="/alzheimer" element={<Alzheimer />} />
      <Route path="/medibot" element={<Medibot />} />
      <Route path="/drug" element={<DrugRecommendation />} />
    </Routes>
  );
};

export default AppRoutes;
