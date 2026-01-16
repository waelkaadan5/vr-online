import BackBtn from "../components/global/BackBtn";

import { useState } from "react";

export default function Interiro() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="w-full h-screen fullscreen">
      {!loaded && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white text-black gap-y-8">
          <div className="loader-3d"></div>
          <span>Loading...</span>
        </div>
      )}

      <iframe
        src="https://interior.vr-twins.com/"
        className="w-full h-full fullscreen border-0 block"
        allow="fullscreen"
        onLoad={() => setLoaded(true)}
      />

      <BackBtn isLink={true} href="/durar" />
    </div>
  );
}
