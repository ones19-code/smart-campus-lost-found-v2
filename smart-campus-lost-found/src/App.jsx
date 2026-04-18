import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ReportItemPage from "./pages/ReportItemPage";
import ViewItemsPage from "./pages/ViewItemsPage";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/report" element={<ReportItemPage />} />
        <Route path="/items" element={<ViewItemsPage />} />
      </Routes>
    </>
  );
}

export default App;