import Hero from "./Hero";

function App() {
  return (
    <>
      <Hero />
      {/* Extra scroll space so parallax works */}
      <div className="h-[200vh] bg-gray-900"></div>
    </>
  );
}


export default App;