'use client';

export default function SecondaryButton({
  children,
  onClick,
  className = '',
  type = 'button',
  disabled = false,
  isLoading = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`btn-secondary ${className} ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      {isLoading ? (
        <div className="w-5 h-5 border-t-2 border-white border-solid rounded-full animate-spin"></div>
      ) : (
        children
      )}
    </button>
  );
}
