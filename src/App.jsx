import { BrowserRouter, Routes, Route } from "react-router-dom";
// import MainLayout from "./layouts/MainLayout";
// import Dashboard from "./pages/Dashboard";
// import Sales from "./pages/Sales";
// import Inventory from "./pages/Inventory";
// import HeroAI from "./pages/HeroAI";
// import CustomerConnect from "./pages/CustomerConnect";
// import LocationIntelligence from "./pages/LocationIntelligence";
// import FundingProfile from "./pages/FundingProfile";
import {
  Dashboard,
  Sales,
  CustomerConnect,
  FundingProfile,
  HeroAI,
  Inventory,
  LocationIntelligence,
  NotFound,
} from "./pages";
import { MainLayout } from "./layouts";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/hero-ai" element={<HeroAI />} />
          <Route path="/customers" element={<CustomerConnect />} />
          <Route path="/locations" element={<LocationIntelligence />} />
          <Route path="/funding" element={<FundingProfile />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
