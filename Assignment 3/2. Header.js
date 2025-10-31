import React from "react";
import { createRoot } from "react-dom/client";

const Header = () => (
  <header>
    <div className="brand">
      <div className="logo">
        <img
      src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
      height="60"
      width="60"
    />
      </div>
      <div>
        <h1>ReactLearn</h1>
        <p>Learn · Build · Reuse Components</p>
      </div>
    </div>
    <nav className="controls">
      <button className="btn">Login</button>
      <button className="btn primary">Get Started</button>
    </nav>
  </header>
);

const root = createRoot(document.getElementById("root"));
root.render(<Header/>);
