export default function Newsletter() {
  return (
    <section className="bg-emerald-50 rounded-xl p-stack-md md:p-stack-lg grid grid-cols-1 md:grid-cols-2 gap-gutter items-center">
      <div className="space-y-4">
        <h2 className="font-headline-h1 text-headline-h1 text-emerald-900">Weekly Dose of Optimism</h2>
        <p className="font-body-lg text-body-lg text-emerald-800/80">Join 50,000 readers who start their Mondays with restorative news that matters. No spam, just progress.</p>
        <form className="flex flex-col sm:flex-row gap-4 pt-4">
          <input className="flex-1 bg-white border-none rounded-full px-6 py-3 text-body-md focus:ring-2 focus:ring-primary outline-none" placeholder="Your email address" type="email" />
          <button className="bg-emerald-800 text-white px-8 py-3 rounded-full font-label-sm text-label-sm hover:bg-emerald-900 transition-colors shadow-md">
            Subscribe
          </button>
        </form>
      </div>
      <div className="hidden md:block relative h-64 overflow-hidden rounded-lg">
        <img alt="Peaceful sunset over water" className="w-full h-full object-cover grayscale opacity-40 mix-blend-multiply" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1k1mlHBDRf83728c3XdynD73QkcewakNdf-K_bIihnLo3-ZTBRVW8MR2xaG_M1s6Gvxcgta1xmFWdh3ag73ofwd-8xDw7WMPYQkdbp9vEcHsHBsWpqWyxYGu--mzelO3PbdNikhhyjxqqhA04XU99RFxHCdT8darAopX6taSd5C91UPjQxTK3WiyT7SSHidNaiAaVeQg6difqrF4muOmfKAINd-W8XbohIl-VzzdhXWhwDkAxbAC703fL6PIj3dQ-FACxdsGnBQ" />
      </div>
    </section>
  );
}
