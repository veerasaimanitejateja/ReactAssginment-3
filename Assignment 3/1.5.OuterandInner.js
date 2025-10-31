import React from "react";
import { createRoot } from "react-dom/client";

const TitleComponent =() => (
    <div className="title">
        <h1>Understanding Nested Components</h1>
        <h2>React components can be nested</h2>
        <h3>Each part handles its own UI logic</h3>
    </div>
);

const OuterTitle = () =>(
    <div>
        <h1>This is the outer React component</h1>
        <TitleComponent/>
    </div>
)
const root = createRoot(document.getElementById("root"));
root.render(<OuterTitle/>);
