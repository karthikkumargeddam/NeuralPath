'use client';

import NavButton from './NavButton';
import SecondaryButton from './SecondaryButton';

export default function Header({
  user,
  handleLogout,
  handleOpenModal,
  scrollToSection,
}) {
  return (
    <nav className="glass-nav fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => typeof window !== 'undefined' && window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#8a2be2] to-[#00f0ff] flex items-center justify-center">
          <span className="text-white font-bold text-sm">NP</span>
        </div>
        <span className="text-xl font-bold text-white tracking-wide">NeuralPath</span>
      </div>

      <div className="hidden md:flex gap-8">
        <NavButton onClick={() => scrollToSection('curriculum')}>Curriculum</NavButton>
        <NavButton onClick={() => scrollToSection('models')}>Models</NavButton>
        <NavButton onClick={() => scrollToSection('articles')}>Articles</NavButton>
        <NavButton onClick={() => scrollToSection('pricing')}>Pricing</NavButton>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-gray-200">
              Hi, <span className="text-gradient font-bold">{user.username}</span>
            </span>
            <SecondaryButton onClick={handleLogout} className="text-sm py-2 px-6">
              Sign Out
            </SecondaryButton>
          </div>
        ) : (
          <SecondaryButton onClick={() => handleOpenModal('login')} className="text-sm py-2 px-6">
            Sign In
          </SecondaryButton>
        )}
      </div>
    </nav>
  );
}
