import AILayer from "../layers/AILayers/AILayers";
import ScientificLayer from "../layers/ScientificLayer/ScientificLayer";
import MechanicalLayer from "../layers/MechanicalLayer/MechanicalLayer";
import SoftwareLayer from "../layers/SoftwareLayer/SoftwareLayer";
import ElectronicsLayer from "../layers/ElectronicLayer/ElectronicLayer";


function EngineeringBackground({children }) {
  return (
    <div className="engineering-background">

      {/* Blueprint Grid */}
      <div className="engineering-background__grid" />

      {/* Background Particles */}
      <div className="engineering-background__particles" />

      {/* Scientific Layer */}
      <ScientificLayer />
      <MechanicalLayer/>
      <SoftwareLayer />
       <ElectronicsLayer/>
       
      <AILayer/>
      
      {/* AI Core */}
      <div className="engineering-ai-core">
        <div className="ai-core__ring" />
        <div className="ai-core__core" />
      </div>

        {/* Website Content */}
      <div className="engineering-background__content">
        {children}
      </div>

    </div>
  );
}

export default EngineeringBackground;