import { Link, useLoaderData } from 'react-router-dom';
import Layout from '../components/Layout';
import ArticleCard from '../components/ArticleCard';
import Newsletter from '../components/Newsletter';
import { Article } from '../data/api';

export default function Home() {
  const articles = useLoaderData() as Article[];

  // Find the hero article
  const heroArticle = articles.find(a => a.isHero) || articles[0];
  // Get other articles for the grid
  const gridArticles = articles.filter(a => a.id !== heroArticle?.id);

  if (!heroArticle) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh] font-display text-headline-h2 text-on-surface">
          No stories found.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Progressive Reading Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-primary/20 z-[60]">
        <div className="h-full bg-primary w-1/3"></div>
      </div>

      <main className="max-w-7xl mx-auto px-8 py-stack-lg space-y-stack-lg">
        {/* Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-7 overflow-hidden rounded-xl bg-surface-container-low aspect-[16/9]">
            <img alt={heroArticle.imageAlt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" src={heroArticle.image} />
          </div>
          <div className="md:col-span-5 flex flex-col justify-center space-y-stack-sm pr-8">
            <div className="flex items-center gap-2">
              <span className="bg-primary-container/20 text-on-primary-container px-3 py-1 rounded-full font-label-sm text-label-sm">{heroArticle.category}</span>
              <span className="material-symbols-outlined text-primary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>{heroArticle.icon}</span>
            </div>
            <h1 className="font-display text-display text-on-surface leading-tight">
              {heroArticle.title}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              {heroArticle.excerpt}
            </p>
            <div className="pt-4">
              <Link to={`/article/${heroArticle.id}`} className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-sm text-label-sm hover:bg-on-primary-fixed-variant transition-colors shadow-sm inline-block">
                Read the Story
              </Link>
            </div>
          </div>
        </section>

        {/* Quote Break */}
        <section className="py-stack-md border-y border-stone-200/60 max-w-4xl mx-auto text-center">
          <blockquote className="font-headline-h2 text-headline-h2 italic text-primary leading-snug">
            "Optimism is not a passive expectation that things will get better; it is the conviction that we can make them better together."
          </blockquote>
        </section>

        {/* Categorized Grid */}
        <section className="space-y-stack-md">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="font-headline-h1 text-headline-h1 text-on-surface">Restorative Headlines</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">Curated narratives of progress and human kindness.</p>
            </div>
            <button className="text-primary font-label-sm text-label-sm flex items-center gap-2 hover:underline">
              View All Stories <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {gridArticles.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        {/* Newsletter Section */}
        <Newsletter />
      </main>
    </Layout>
  );
}
