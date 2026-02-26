import { useTheme } from "../context/ThemeContext";
import moonIcon from "../assets/Combined Shape.png";
import sunIcon from "../assets/sun-shape.png";

export default function Header() {
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <div className="flex justify-between items-center mb-10">
      <h1 className="text-4xl font-bold tracking-[12px] text-white">TODO</h1>
      <button
        onClick={toggleDarkMode}
        className="transition-transform hover:scale-110 cursor-pointer"
        aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      >
        <img
          src={darkMode ? sunIcon : moonIcon}
          alt="theme icon"
          className="w-6 h-6"
        />
      </button>
    </div>
  );
}
