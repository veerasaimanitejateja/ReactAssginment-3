import React from "react";
import { createRoot } from "react-dom/client";

const TitleComponent = () => (
  <div className="title">
    <h1>Welcome to React Components</h1>
  </div>
);

const App = () => (
  <div>
    <h2>How React Components Work</h2>

    <p>Using {"{TitleComponent}"} — just a reference, doesn’t render output.</p>
    {TitleComponent} 

    <p>Using {"{<TitleComponent/>}"} — renders JSX returned by the component.</p>
    <TitleComponent />

    <p>
      Using {"{<TitleComponent></TitleComponent>}"} — same as self-closing tag.
    </p>
    <TitleComponent></TitleComponent>
  </div>
);

const root = createRoot(document.getElementById("root"));
root.render(<App />);
