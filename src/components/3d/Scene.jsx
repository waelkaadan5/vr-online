import Model from "./Model";
import Loader from "./3dLoader";

import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { activeCurrentScene } from "../global/SceneManager";

export default function Scene({ t, is3dOpen, setIs3dOpen }) {
  const models = [
    {
      id: "FirstFloor",
      name: "Al-Sadafa_B1_FirstFloor",
      label: t("firstFloor"),
    },
    {
      id: "GroundFloor",
      name: "Al-Sadafa_B1_GroundFloor-v1",
      label: t("groundFloor"),
    },
    { id: "Roof", name: "Al-Sadafa_B1_Roof", label: t("roofTop") },
    { id: "Villa", name: "Al-Sadafa_B1VILLA", label: t("fullVilla") },
  ];
  const [selectedModel, setSelectedModel] = useState(models[0].name);

  if (!is3dOpen) return;
  return (
    <div className="w-full h-screen fullscreen absolute top-0 left-0 z-100">
      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10 flex gap-3 flex-wrap justify-center w-full px-4">
        {models.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelectedModel(m.name)}
            className={`lg:px-5 mobile-view:px-3.5 px-3.5 lg:py-2.5 mobile-view:py-2 py-2 rounded-full lg:text-sm text-xs font-medium shadow-lg transition-all ${
              selectedModel === m.name
                ? "bg-blue-600 text-white ring-2 ring-blue-300"
                : "bg-white/80 backdrop-blur-md text-slate-700 hover:bg-white"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <button
        onClick={() => {
          setIs3dOpen(false);
          activeCurrentScene();
        }}
        className="absolute lg:top-6 mobile-view:top-4 top-4 lg:right-6 mobile-view::right-4 right-4 z-20 bg-red-500 text-white lg:w-10 lg:h-10 mobile-view:w-8 mobile-view:h-8 w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors font-bold"
        title="Close Scene"
      >
        ✕
      </button>

      <Canvas
        frameloop="demand"
        gl={{
          powerPreference: "high-performance",
        }}
        className="w-full h-screen bg-[#f3f4f6]"
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} />

        <Suspense fallback={<Loader />}>
          <Model name={selectedModel} />
        </Suspense>

        <OrbitControls
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
          minDistance={5}
          maxDistance={9}
        />
      </Canvas>
    </div>
  );
}
