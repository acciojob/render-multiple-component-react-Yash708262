import React, { Component, useState } from "react";
import "../styles/App.css";

const App = () => {
  const projects = [
    { name: "AI Chatbot", description: "A chatbot using AI" },
    { name: "Food Delivery App", description: "Order food online" },
    { name: "Portfolio Website", description: "Showcase my projects" },
  ];
  return (
    <div id="main" className="ns-wrapper">
      {projects.map((project, index) => (
        <div key={index} style={{border:"1px solid black", borderRadius:"10px", margin:"5px"}}>
          <h1 data-ns-test="project-name">{project.name}</h1>
          <h6 data-ns-test="project-description">{project.description}</h6>
        </div>
      ))}
    </div>
  );
};

export default App;
