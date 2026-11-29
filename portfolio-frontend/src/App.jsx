
import EngineeringBackground from "../src/background/EngineeringBackground/EngineeringBackground";
import MainLayout from "./layouts/MainLayout";

import { useState , useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import EngineeringLoader from "../src/componet/EngineeringLoader/EngineeringLoader";
import EngineeringNotFound from "../src/componet/EngineeringNotFound/EngineeringNotFound";


function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <BrowserRouter>
      {isLoading ? (
        <EngineeringLoader />
      ) : (
        <Routes>
          <Route
            path="/"
            element={
              <EngineeringBackground>
                <MainLayout />
              </EngineeringBackground>
            }
          />

          <Route path="*" element={<EngineeringNotFound />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App
