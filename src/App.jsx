import { Routes, Route } from "react-router-dom";
import Overview from "./pages/Overview";

import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Overview />} />
     
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}