import React from "react";
import { createRoot } from "react-dom/client";

const jsxHeader = (
    <div className="title">
        <h1>Learning React with JSX</h1>
        <h2>JSX lets you write HTML inside JavaScript</h2>
        <h3>It makes React code simple and readable</h3>
    </div>
)
const root = createRoot(document.getElementById("root"));
root.render(jsxHeader);
