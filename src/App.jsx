import { useState } from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Login } from "./pages/Login";
import { Admin } from "./pages/Admin";
import { Toaster } from "@/components/ui/toaster";
import { ReactLenis } from '@studio-freight/react-lenis';
import { CustomCursor } from "./components/CustomCursor";
import { ParticleBackground } from "./components/ParticleBackground";
import { NoiseOverlay } from "./components/NoiseOverlay";
import { ScrollProgress } from "./components/ScrollProgress";
import { Preloader } from "./components/Preloader";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothTouch: true }}>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <NoiseOverlay />
      <ParticleBackground />
      <CustomCursor />
      <ScrollProgress />
      <Toaster />
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            } 
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ReactLenis>
  );
}

export default App;
