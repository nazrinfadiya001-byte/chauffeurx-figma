import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <div className="relative min-h-screen w-full bg-white">
      <Navbar />
      <Home />
    </div>
  );
}

export default App;