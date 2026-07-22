import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import Button from "./Button";

function ThemeToggleButton() {
  const { toggleTheme } = useContext(ThemeContext);

  return (
    <Button
      label="Theme"
      onClick={toggleTheme}
    />
  );
}

export default ThemeToggleButton;