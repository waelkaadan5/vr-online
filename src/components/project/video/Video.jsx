import {
  activeScene,
  deactiveScene,
  sceneRegistry,
} from "../../global/SceneManager";

export default function Video({
  number,
  sceneControlsRef,
  onLoaded,
  projectName,
  time = "day",
  className = "",
}) {
  const isVideo = number % 2;
  const turnName = `turn${number}`;
  const angleName = `angle${number}`;
  const reverseName = `reverse${number}`;
  const prevAngle = `angle${number - 1}`;

  const rePlay = () => {
    if (sceneControlsRef?.current)
      sceneControlsRef.current.classList.remove("disable-controls");
  };

  const turnSrc = `/videos/projects/${projectName}/${time}/turn${number}`;
  const angleSrc = `/videos/projects/${projectName}/${time}/angle${number}`;
  const reverseSrc = `/videos/projects/${projectName}/${time}/reverse${number}`;
  const poster = `/imgs/projects/${projectName}/${time}/${number}.webp`;
  const turnPoster = `/imgs/projects/${projectName}/${time}/${
    number - 1 || 4
  }.webp`;

  // const reversePoster = `/imgs/projects/${projectName}/${time}/${
  //   number == 4 ? 1 : number + 1
  // }.webp`;
  const isFirstVideo = number == 1;

  return (
    <>
      {!isFirstVideo && (
        <video
          ref={(el) => {
            if (el) sceneRegistry.videos[time][`turn${number}`] = el;
          }}
          className={`${className} ${time} absolute inset-0 w-screen h-screen h-svh fullscreen object-cover pointer-events-none  hidden`}
          poster={turnPoster}
          autoPlay={false}
          playsInline={true}
          onEnded={async () => {
            await activeScene(sceneRegistry.videos[time][angleName]);
            deactiveScene(sceneRegistry.videos[time][turnName]);
            rePlay();
          }}
          onError={rePlay}
          muted
          preload={isFirstVideo ? "none" : "auto"}
        >
          <source src={`${turnSrc}.webm`} type="video/webm" />
          <source src={`${turnSrc}.mp4`} type="video/mp4" />
          your browser not supported videos
        </video>
      )}

      {!isFirstVideo && (
        <video
          ref={(el) => {
            if (el) sceneRegistry.videos[time][`reverse${number}`] = el;
          }}
          className={`${className} ${time} absolute inset-0 w-screen h-screen h-svh fullscreen object-cover pointer-events-none  hidden`}
          playsInline={true}
          poster={poster}
          onEnded={async () => {
            await activeScene(sceneRegistry.videos[time][prevAngle]);
            deactiveScene(sceneRegistry.videos[time][reverseName]);
            rePlay();
          }}
          onError={rePlay}
          muted
          preload={isFirstVideo ? "none" : "auto"}
        >
          <source src={`${reverseSrc}.webm`} type="video/webm" />
          <source src={`${reverseSrc}.mp4`} type="video/mp4" />
          your browser not supported videos
        </video>
      )}

      {isVideo ? (
        <video
          onCanPlay={() => {
            if (time != "day" || !isFirstVideo) return;
            onLoaded?.();
          }}
          ref={(el) => {
            if (el) sceneRegistry.videos[time][`angle${number}`] = el;
          }}
          className={`${className} ${time} absolute inset-0 w-screen h-screen h-svh fullscreen object-cover pointer-events-none  ${
            isFirstVideo && time == "day" ? "" : "hidden"
          } z-1`}
          poster={poster}
          playsInline={true}
          muted
          onError={rePlay}
          loop
          preload="auto"
          autoPlay={isFirstVideo && time == "day"}
        >
          <source src={`${angleSrc}.webm`} type="video/webm" />
          <source src={`${angleSrc}.mp4`} type="video/mp4" />
          your browser not supported videos
        </video>
      ) : (
        <img
          onError={rePlay}
          ref={(el) => {
            if (el) sceneRegistry.videos[time][`angle${number}`] = el;
          }}
          className={`${className} ${time} absolute inset-0 w-screen h-screen h-svh fullscreen object-cover pointer-events-none  ${
            isFirstVideo && time == "day" ? "" : "hidden"
          } z-1`}
          src={`/imgs/projects/durar/${time}/${number}.webp`}
        ></img>
      )}
    </>
  );
}
