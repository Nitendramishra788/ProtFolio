import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";

// importing background css file
import "../src/background/EngineeringBackground/EngineeringBackground.css";
import "../src/background/layers/AILayers/AILayers.css";
import "../src/background/layers/ElectronicLayer/ElectronicLayer.css";
import "../src/background/layers/MechanicalLayer/MechanicalLayer.css";
import "../src/background/layers/ScientificLayer/ScientificLayer.css";
import "../src/background/layers/SoftwareLayer/SoftwareLayer.css";


// THIS IS part of importing component 
import "../src/componet/NavBar/NavBar.css"
import "../src/componet/EngineeringLoader/EngineeringLoader.css";
import "../src/componet/EngineeringNotFound/EngineeringNotFound.css";


// this is part of importing sections 

import "../src/section/home/home.css";
import "../src/section/about/about.css";
import "../src/section/skills/skills.css";
import "../src/section/skills/skillsCard.css";
import "../src/section/projects/projects.css";
import "../src/section/projects/projectCard.css";
import "../src/section/Contact/Contact.css";

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
