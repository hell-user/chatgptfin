import useTheme from "../../hooks/useTheme";

export default function ThemeToggle() {
  const { dark, setDark } = useTheme();

  return (
    <button onClick={() => setDark(!dark)} className="border px-4 py-2 rounded-lg">
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}
