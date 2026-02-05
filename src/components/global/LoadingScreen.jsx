export default function LoadingScreen() {
  return (
    <figure className="fixed w-screen justify-center h-svh bg-white flex items-center flex-col z-1000000">
      <video
        className="lg:size-64 mobile-view:size-42 size-42 opacity-95"
        src="/videos/loading.mp4"
        autoPlay
        loop
        playsInline
        muted
      />

      <figcaption className="text-lg font-semibold">Loading...</figcaption>
    </figure>
  );
}
