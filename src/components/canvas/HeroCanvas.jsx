import { OrbitControls, Preload } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import HeroAnimation from "./HeroAnimation";
import CanvasLoader from "./Loader";


const HeroCanvas = () => {


    const [isMobile, setIsMobile] = useState(false);
  const [zoom, setZoom] = useState(25);
  const controlsRef = useRef();

  useEffect(() => {
    const handleScroll = (event) => {
      const delta = event.deltaY || event.detail || event.wheelDelta;
      
      if (delta > 0) {
        setZoom(prevZoom => Math.min(prevZoom + 0.5, 20));
      } else {
        setZoom(prevZoom => Math.max(prevZoom - 0.5, 2));
      }
    };

    window.addEventListener('wheel', handleScroll);

    let touchStartY = 0;
    
    const handleTouchStart = (event) => {
      touchStartY = event.touches[0].clientY;
    };

    const handleTouchMove = (event) => {
      if (!touchStartY) return;
      
      const touchEndY = event.touches[0].clientY;
      const deltaY = touchStartY - touchEndY;
      
      if (Math.abs(deltaY) > 10) {
        if (deltaY > 0) {
          setZoom(prevZoom => Math.max(prevZoom - 0.5, 2));
        } else {
          setZoom(prevZoom => Math.min(prevZoom + 0.5, 20));
        }
        touchStartY = touchEndY;
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('wheel', handleScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Handle mobile detection
  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 500px)");
    setIsMobile(mediaQuery.matches);

    const handleMediaQueryChange = (event) => {
      setIsMobile(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
    };
  }, []);

  return (
    <Canvas
      frameloop='always'
      shadows
      dpr={[1, 1]}
      camera={{ position: [20, 1, 5], fov: zoom }}
      gl={{ preserveDrawingBuffer: true }}
    >
      <Suspense fallback={<CanvasLoader/>}>
        <OrbitControls
          ref={controlsRef}
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
        <HeroAnimation/>
      </Suspense>

      <Preload all />
    </Canvas>
  );
}
export default HeroCanvas;