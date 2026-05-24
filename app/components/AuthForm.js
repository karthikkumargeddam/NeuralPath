'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import CtaButton from './CtaButton';

export default function AuthForm({
  isOpen = true,
  onClose = () => {},
  isModal = true,
  initialMode = 'register',
  onSuccess = () => {},
}) {
  const router = useRouter();
  const [authMode, setAuthMode] = useState(initialMode);
  const [usernameInput, setUsernameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  // Sync mode if initialMode prop changes
  useEffect(() => {
    setAuthMode(initialMode);
  }, [initialMode]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    // Simulate Network Latency
    setTimeout(() => {
      if (authMode === 'register') {
        if (usernameInput.length < 3) {
          setErrorMsg('Username must be at least 3 characters long.');
          setLoading(false);
          return;
        }
        if (passwordInput.length < 6) {
          setErrorMsg('Password must be at least 6 characters long.');
          setLoading(false);
          return;
        }
        const mockUser = { id: Date.now(), username: usernameInput, email: emailInput };
        localStorage.setItem('user', JSON.stringify(mockUser));
        onSuccess(mockUser);
        
        if (isModal) {
          onClose();
        } else {
          router.push('/');
        }
      } else {
        // Sign In simulation
        if (!emailInput || passwordInput.length < 6) {
          setErrorMsg('Invalid email or password.');
          setLoading(false);
          return;
        }
        // Extract username from email
        const username = emailInput.split('@')[0];
        const mockUser = { id: Date.now(), username: username, email: emailInput };
        localStorage.setItem('user', JSON.stringify(mockUser));
        onSuccess(mockUser);

        if (isModal) {
          onClose();
        } else {
          router.push('/');
        }
      }
      setLoading(false);
    }, 1000);
  };

  if (isModal && !isOpen) return null;

  const formContent = (
    <div className={`glass-panel max-w-md w-full p-8 relative flex flex-col gap-6 border border-white/10 shadow-2xl transition-all ${isModal ? 'scale-100' : ''}`}>
      {isModal && (
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white text-2xl transition-colors cursor-pointer"
        >
          &times;
        </button>
      )}

      <div className="text-center">
        <h3 className="text-2xl font-extrabold text-white mb-2">
          {authMode === 'register' ? 'Create Free Account' : 'Welcome Back'}
        </h3>
        <p className="text-sm text-gray-400">
          {authMode === 'register' ? 'Join NeuralPath to master artificial intelligence' : 'Sign in to access your curriculum and progress'}
        </p>
      </div>

      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3 text-center">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
        {authMode === 'register' && (
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Username</label>
            <input
              key="auth-username"
              type="text"
              required
              placeholder="Enter your username"
              value={usernameInput || ''}
              onChange={(e) => setUsernameInput(e.target.value)}
              disabled={loading}
              className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--accent-blue)] transition-colors"
            />
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {authMode === 'register' ? 'Email Address' : 'Email or Username'}
          </label>
          <input
            key="auth-email"
            type={authMode === 'register' ? 'email' : 'text'}
            required
            placeholder={authMode === 'register' ? "you@example.com" : "Enter your email or username"}
            value={emailInput || ''}
            onChange={(e) => setEmailInput(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--accent-blue)] transition-colors"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Password</label>
          <input
            key="auth-password"
            type="password"
            required
            placeholder="••••••••"
            value={passwordInput || ''}
            onChange={(e) => setPasswordInput(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[var(--accent-blue)] transition-colors"
          />
        </div>

        <CtaButton
          type="submit"
          disabled={loading}
          isLoading={loading}
          className="w-full mt-4"
        >
          {authMode === 'register' ? 'Sign Up' : 'Sign In'}
        </CtaButton>
      </form>

      <div className="text-center text-sm text-gray-400 pt-2 border-t border-white/5">
        {authMode === 'register' ? (
          <>
            Already have an account?{' '}
            <span 
              onClick={() => { setAuthMode('login'); setErrorMsg(null); }}
              className="text-[var(--accent-blue)] hover:underline cursor-pointer font-medium"
            >
              Sign In
            </span>
          </>
        ) : (
          <>
            Need an account?{' '}
            <span 
              onClick={() => { setAuthMode('register'); setErrorMsg(null); }}
              className="text-[var(--accent-blue)] hover:underline cursor-pointer font-medium"
            >
              Sign Up
            </span>
          </>
        )}
      </div>
    </div>
  );

  if (isModal) {
    return (
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-md flex items-center justify-center z-[100] px-4"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {formContent}
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center w-full px-4 py-12">
      {formContent}
    </div>
  );
}
