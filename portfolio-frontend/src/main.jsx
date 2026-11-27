import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// importing background css file
import "../src/background/EngineeringBackground/EngineeringBackground.css";
import "../src/background/layers/AILayers/AILayers.css";
import "../src/background/layers/ElectronicLayer/ElectronicLayer.css";
import "../src/background/layers/MechanicalLayer/MechanicalLayer.css";
import "../src/background/layers/ScientificLayer/ScientificLayer.css";
import "../src/background/layers/SoftwareLayer/SoftwareLayer.css";

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
