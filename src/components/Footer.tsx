import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-stone-100 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 mt-stack-lg">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-8 py-16 w-full gap-8">
        <div className="space-y-2 text-center md:text-left">
          <p className="text-xl font-serif italic text-emerald-800 dark:text-emerald-200">Radical Optimism</p>
          <p className="font-serif text-stone-700 dark:text-stone-300 text-body-md">© 2024 Radical Optimism. Spreading restorative narratives.</p>
        </div>
        <nav>
          <ul className="flex flex-wrap justify-center gap-8 font-serif text-stone-700 dark:text-stone-300">
            <li><Link className="text-stone-500 dark:text-stone-400 hover:underline decoration-emerald-500 underline-offset-4 transition-opacity opacity-100 hover:opacity-80" to="/newsletter">Newsletter</Link></li>
            <li><Link className="text-stone-500 dark:text-stone-400 hover:underline decoration-emerald-500 underline-offset-4 transition-opacity opacity-100 hover:opacity-80" to="/about">About Us</Link></li>
            <li><Link className="text-stone-500 dark:text-stone-400 hover:underline decoration-emerald-500 underline-offset-4 transition-opacity opacity-100 hover:opacity-80" to="/guidelines">Submission Guidelines</Link></li>
            <li><Link className="text-stone-500 dark:text-stone-400 hover:underline decoration-emerald-500 underline-offset-4 transition-opacity opacity-100 hover:opacity-80" to="/privacy">Privacy</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
