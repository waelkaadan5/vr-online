export default function VideoLoader({ ref }) {
  return (
    <div
      ref={ref}
      className="z-300 fixed inset-0 w-screen h-screen h-svh fullscreen bg-white content-center text-center"
    >
      <div className="loader mx-auto" />
      <h2 className="lg:text-xl text-lg font-semibold mt-5">Loading...</h2>
    </div>
  );
}
