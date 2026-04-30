import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-md docked full-width top-0 sticky z-50 border-b border-stone-200/60 dark:border-stone-800">
      <nav className="flex justify-between items-center max-w-7xl mx-auto px-8 h-20 w-full">
        <div className="flex items-center gap-12">
          <Link to="/" className="text-2xl font-serif italic font-semibold text-emerald-700 dark:text-emerald-400">Radical Optimism</Link>
          <ul className="hidden md:flex items-center gap-8">
            <li><NavLink className="text-stone-600 dark:text-stone-400 font-medium font-label-sm text-label-sm hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors duration-300" to="/coming-soon">Environment</NavLink></li>
            <li><NavLink className="text-stone-600 dark:text-stone-400 font-medium font-label-sm text-label-sm hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors duration-300" to="/coming-soon">Community</NavLink></li>
            <li><NavLink className="text-stone-600 dark:text-stone-400 font-medium font-label-sm text-label-sm hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors duration-300" to="/coming-soon">Innovation</NavLink></li>
            <li><NavLink className="text-stone-600 dark:text-stone-400 font-medium font-label-sm text-label-sm hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors duration-300" to="/coming-soon">Health</NavLink></li>
          </ul>
        </div>
        <div className="flex items-center gap-6">
          <button className="scale-95 active:opacity-80 transition-transform text-stone-600 hover:text-emerald-600">
            <span className="material-symbols-outlined">search</span>
          </button>
          <button className="scale-95 active:opacity-80 transition-transform text-stone-600 hover:text-emerald-600">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
