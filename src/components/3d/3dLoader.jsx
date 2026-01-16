import { Html, useProgress } from "@react-three/drei";

function Loader() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="loader-3d mb-9 mx-auto"></div>
      <div className="w-max">Loading {Math.round(progress)}%</div>
    </Html>
  );
}

export default Loader;
