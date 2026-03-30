export default function Button({ children, onClick, variant = "primary" }) {
  const base = "px-3 py-2 rounded-sm font-medium transition-colors min-h-12 ";
  const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    danger: "bg-red-500 text-white hover:bg-red-600",
    success: "bg-green-500 text-white hover:bg-green-600",
    secondary: "bg-gray-400 text-white hover:bg-gray-500",
  };
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}
