import { useState, useEffect } from "react";
import "./Loader.scss";

function Loader() {
  const [isLight, setIsLight] = useState(
    () => localStorage.getItem("cncpt-theme") === "light"
  );

  useEffect(() => {
    const handleStorage = () => {
      setIsLight(localStorage.getItem("cncpt-theme") === "light");
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  return (
    <div className={`loading ${isLight ? "loading--light" : "loading--dark"}`}>
      <div className="loading__content">
        <div className="loading__wordmark">
          {"Insyde".split("").map((char, i) => (
            <span
              key={i}
              className="loading__char"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {char}
            </span>
          ))}
        </div>
        <div className="loading__bar-wrap">
          <div className="loading__bar" />
        </div>
      </div>
    </div>
  );
}

export default Loader;
