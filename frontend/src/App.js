import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HackathonShowcase from "./components/HackathonShowcase";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HackathonShowcase />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;