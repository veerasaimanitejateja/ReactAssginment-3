import React from "react";
import { createRoot } from "react-dom/client";

const TitleComponent =() => (
    <div className="title">
        <h1>React Functional Components</h1>
        <h2>They are simple JavaScript functions</h2>
        <h3>Each component returns a piece of UI</h3>
    </div>
    );
const root = createRoot(document.getElementById("root"));
root.render(<TitleComponent/>);
