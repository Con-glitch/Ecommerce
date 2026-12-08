import React, { useState, useEffect } from "react";
import DotLoader from "react-spinners/DotLoader";

const colors = ["#db4444", "#ffcc00", "#00cc66", "#3399ff", "#cc33ff"]; // Add as many colors as you want

const Spinner = () => {
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prevIndex) => (prevIndex + 1) % colors.length);
    }, 500); // Change color every 500ms

    return () => clearInterval(interval); // Cleanup on unmount
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center bg-[#00000086] backdrop-blur-sm z-50">
      <DotLoader
        color={colors[colorIndex]}
        loading={true}
        size={100}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
};

export default Spinner;
