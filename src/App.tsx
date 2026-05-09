function App() {
  return (
    <>
      {/* background*/}
      <div className="fixed inset-0 bg-[url('/background.png')] bg-cover bg-center bg-no-repeat -z-10 " />
      <div className="fixed inset-0 backdrop-blur-[3px] bg-black/50 -z-10" />

      {/* content */}
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <img
          className="rounded-full w-96 h-96"
          src="/collector.jpg"
          alt="image description"
        />
        <p className="text-xl font-extrabold text-red-700">dev3rest</p>
      </div>
    </>
  );
}

export default App;
