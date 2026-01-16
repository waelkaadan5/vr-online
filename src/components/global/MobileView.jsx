export default function MobileView() {
  return (
    <div className="fixed top-0 left-0 rotate-message bg-white w-screen h-svh z-999 flex items-center justify-center flex-col">
      <video
        className="w-64 opacity-95"
        src="/videos/rotate-phone.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <h2 className="text-xl">Please Rotate your device</h2>
    </div>
  );
}
