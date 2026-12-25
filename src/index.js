import { render } from "react-dom";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";
import Cc from "./pages/Cc";
import Ce from "./pages/Ce";
import Coty from "./pages/Coty";

const rootElement = document.getElementById("root");
render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/cc" replace />} />
      <Route path="cc" element={<Cc />} />
      <Route path="ce" element={<Ce />} />
      <Route path="coty" element={<Coty />} />
      <Route path="*" element={<Navigate to="/cc" replace />} />
    </Routes>
  </BrowserRouter>,
  rootElement
);
