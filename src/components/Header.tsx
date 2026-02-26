import { useTheme } from "../context/ThemeContext";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router";
import moonIcon from "../assets/Combined Shape.png";
import sunIcon from "../assets/sun-shape.png";

export default function Header() {
  const { darkMode, toggleDarkMode } = useTheme();
  const email = useAuthStore((state) => state.email);
  const signOut = useAuthStore((state) => state.signOut);
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate("/signin");
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold tracking-[12px] text-white">TODO</h1>
        <div className="flex items-center gap-4">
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
      </div>

      {/* User info bar */}
      <div className="flex justify-between items-center">
        <p className="text-white/80 text-sm truncate max-w-[70%]" title={email}>
          {email}
        </p>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm transition-colors cursor-pointer"
          aria-label="Sign out"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          Sign Out
        </button>
      </div>
    </div>
  );
}
