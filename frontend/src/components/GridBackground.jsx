import { useState } from "react";

export const GridBackground = ({ children }) => {
  const [pos, setPos] = useState({ x: "-100%", y: "-100%" });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: `${e.clientX - rect.left}px`,
      y: `${e.clientY - rect.top}px`,
    });
  };

  return (
    <div
      className="relative min-h-screen bg-[#0a0a0a] overflow-hidden w-full"
      onMouseMove={handleMouseMove}
    >
      {/* The Masked Grid Layer */}
      <div
        style={{ "--x": pos.x, "--y": pos.y }}
        className="absolute inset-0 grid-bg pointer-events-none"
      />
      
      {/* The Content Layer */}
      <div className="relative z-10 w-full">
        {children}
      </div>
    </div>
  );
};