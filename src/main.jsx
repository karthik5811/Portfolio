import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { profile } from "./data/profile";
import "./styles/font.css";
import "./styles/style.css";

document.title = profile.name + " — " + document.title;
createRoot(document.getElementById("root")).render(<App />);
