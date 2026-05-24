'use client';

export default function NavButton({
  children,
  onClick,
  className = '',
}) {
  return (
    <button
      onClick={onClick}
      className={`hover:text-white transition-colors cursor-pointer bg-transparent border-none text-sm font-medium text-gray-300 ${className}`}
    >
      {children}
    </button>
  );
}
