import { useState } from "react";

function App() {
  const [pos, setPos] = useState({ x: "0px", y: "0px" });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: `${e.clientX - rect.left}px`,
      y: `${e.clientY - rect.top}px`,
    });
  };

  return (
    <div className="min-h-screen bg-black">
      <div
        onMouseMove={handleMouseMove}
        style={{ "--x": pos.x, "--y": pos.y }}
        className="min-h-screen bg-black grid-bg"
      ></div>
    </div>
  );
}

export default App;
