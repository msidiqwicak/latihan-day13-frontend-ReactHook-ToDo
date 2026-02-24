

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
}

import moonIcon from "../assets/Combined Shape.png";
import sunIcon from "../assets/sun-shape.png";

export default function Header({ darkMode, setDarkMode }: HeaderProps) {
  return (
    <div className="flex justify-between items-center mb-10">
      <h1 className="text-4xl font-bold tracking-[12px] text-white">
        TODO
      </h1>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="transition-transform hover:scale-110  cursor-pointer"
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