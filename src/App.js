import React from "react";
import "./App.css";

const applications = [
  {
    name: "Customer Support Agent",
    description: "AI powered customer service chatbot",
    url: "https://genai-backend.azurewebsites.net/chatbot"
  },
  {
    name: "Sales Forecasting Tool",
    description: "Predictive analytics for sales trends",
    url: "https://genai-backend.azurewebsites.net/sales"
  },
  {
    name: "Image Recognition System",
    description: "Object detection and classification",
    url: "https://genai-backend.azurewebsites.net/vision"
  },
  {
    name: "Process Automation",
    description: "Automating repetitive tasks",
    url: "https://genai-backend.azurewebsites.net/automation"
  }
];

function App() {
  const launchApp = (url) => {
    window.location.href = url;
  };

  return (
    <div className="container">
      <header>
        <h1>AI Prototype Hub</h1>
        <input type="text" placeholder="Search POCs..." />
      </header>

      <h2>Explore AI-driven solutions for real business challenges.</h2>

      <div className="grid">
        {applications.map((app, index) => (
          <div className="card" key={index}>
            <h3>{app.name}</h3>
            <p>{app.description}</p>
            <button onClick={() => launchApp(app.url)}>
              Launch Demo
            </button>
          </div>
        ))}
      </div>

      <footer>
        <p>© 2026 AI Prototype Hub</p>
      </footer>
    </div>
  );
}

export default App;