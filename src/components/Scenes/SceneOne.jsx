import { sceneRegistry } from "../global/SceneManager";

export default function SceneOne() {
  return (
    <video
      ref={(el) => {
        if (el) sceneRegistry["master_plan"] = el;
      }}
      poster="/imgs/scenes/master.webp"
      preload="auto"
      autoPlay
      muted
      playsInline={true}
      draggable={false}
      loop
      className="absolute object-cover inset-0 w-screen h-screen h-svh fullscreen"
    >
      <source src="/videos/cloud.webm" type="video/webm" />
      <source src="/videos/cloud.mp4" type="video/mp4" />
    </video>
  );
}
