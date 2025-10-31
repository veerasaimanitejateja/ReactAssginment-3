import React from "react";
import { createRoot } from "react-dom/client";

const nestedHeader = React.createElement(
    "div",{className:"title"},
    React.createElement("h1",null,"Introduction to React"),
    React.createElement("h2",null,"React helps you build user interfaces easily"),
    React.createElement("h3",null,"It uses components to organize your code")
);
const root = createRoot(document.getElementById("root"));
root.render(nestedHeader);
