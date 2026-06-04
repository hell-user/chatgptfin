import ThemeToggle from "../ui/ThemeToggle";

export default function Navbar() {
  return (
    <header className="border-b p-4 flex justify-between">
      <h1 className="font-semibold">Dashboard</h1>
      <ThemeToggle />
    </header>
  );
}
