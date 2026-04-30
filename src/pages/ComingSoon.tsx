import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

export default function ComingSoon() {
  return (
    <Layout>
      <main className="max-w-7xl mx-auto px-8 py-stack-lg flex flex-col items-center justify-center text-center min-h-[60vh]">
        <div className="space-y-6 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-container/20 text-on-primary-container rounded-full font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-[16px]">rocket_launch</span>
            Coming Soon
          </div>
          <h1 className="font-display text-display text-on-surface leading-tight">
            We're Building Something Inspiring
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
            This section of Radical Optimism is currently under development. We are curating more narratives of progress and human kindness to share with you soon.
          </p>
          <div className="pt-6">
            <Link to="/" className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-sm text-label-sm hover:bg-on-primary-fixed-variant transition-colors shadow-sm inline-block">
              Return Home
            </Link>
          </div>
        </div>
      </main>
    </Layout>
  );
}
