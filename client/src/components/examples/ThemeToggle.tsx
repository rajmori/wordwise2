import { ThemeToggle } from '../ThemeToggle';

export default function ThemeToggleExample() {
  return (
    <div className="flex gap-4 items-center p-8">
      <ThemeToggle variant="default" />
      <ThemeToggle variant="light" />
    </div>
  );
}
