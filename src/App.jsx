import React from "react";
import ResponsiveComponent from "./ResponsiveComponent";  // or "./components/ResponsiveComponent" if in folder
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Responsive Student Info</h1>
      <ResponsiveComponent />
    </div>
  );
}

export default App;
