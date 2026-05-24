'use client';

import AuthForm from '../components/AuthForm';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Navigation Header Link */}
      <header className="w-full max-w-6xl mx-auto px-6 py-6 flex justify-between items-center z-10">
        <Link href="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#8a2be2] to-[#00f0ff] flex items-center justify-center">
            <span className="text-white font-bold text-sm">NP</span>
          </div>
          <span className="text-xl font-bold text-white tracking-wide">NeuralPath</span>
        </Link>
        <Link href="/" className="text-sm font-semibold text-gray-400 hover:text-white transition-colors">
          &larr; Back to Home
        </Link>
      </header>

      {/* Standalone Signup Form Section */}
      <main className="flex-grow flex items-center justify-center relative">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-purple)]/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--accent-blue)]/10 blur-[120px] rounded-full"></div>
        
        <div className="relative z-10 w-full max-w-md">
          <AuthForm isModal={false} initialMode="register" />
        </div>
      </main>
    </div>
  );
}
