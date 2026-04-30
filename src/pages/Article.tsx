import { Link, useLoaderData } from 'react-router-dom';
import Layout from '../components/Layout';
import { Article as ArticleType } from '../data/api';

export default function Article() {
  const { article, relatedStories } = useLoaderData() as { article: ArticleType | null, relatedStories: ArticleType[] };

  if (!article) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-8 py-12 text-center">
          <h1 className="text-2xl font-bold">Article not found</h1>
          <Link to="/" className="text-primary hover:underline">Go back to Home</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Progressive Disclosure Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-[60] bg-surface-container">
        <div className="h-full bg-primary-container w-[45%]"></div>
      </div>

      <main className="max-w-7xl mx-auto px-8 py-12">
        {/* Article Header */}
        <header className="mb-stack-lg max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-container/20 text-on-primary-container rounded-full font-label-sm text-label-sm mb-6">
            {article.icon && <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>{article.icon}</span>}
            {article.category}
          </div>
          <h1 className="font-display text-display text-on-surface mb-6 leading-tight">{article.title}</h1>
          <p className="font-headline-h3 text-headline-h3 text-on-surface-variant italic max-w-2xl mx-auto">{article.excerpt}</p>
        </header>

        {/* Hero Image */}
        <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden mb-stack-lg shadow-sm border border-stone-200">
          <img alt={article.imageAlt} className="w-full h-full object-cover" src={article.image} />
          {article.author && (
            <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full font-caption text-caption text-stone-600">
              Photo by {article.author}
            </div>
          )}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Left Sidebar (Share) */}
          <aside className="md:col-span-1 flex md:flex-col items-center gap-6 py-4">
            <div className="sticky top-32 flex flex-col gap-6">
              <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined">share</span>
              </button>
              <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined">bookmark</span>
              </button>
              <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined">favorite</span>
              </button>
            </div>
          </aside>

          {/* Main Body */}
          <article className="md:col-span-7 prose prose-stone lg:prose-xl">
            <div className="font-body-lg text-body-lg text-on-surface leading-relaxed space-y-8">
              {article.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.trim().startsWith('##')) {
                  return <h2 key={index} className="font-headline-h2 text-headline-h2 text-on-surface mt-12 mb-6">{paragraph.replace('##', '').trim()}</h2>;
                }
                return <p key={index} className={index === 0 ? "first-letter:text-5xl first-letter:font-serif first-letter:float-left first-letter:mr-3 first-letter:text-primary" : ""}>{paragraph.trim()}</p>;
              })}

              {article.quote && (
                <blockquote className="my-stack-md py-8 border-y border-stone-100 flex flex-col items-center text-center">
                  <div className="text-primary-container mb-4">
                    <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>format_quote</span>
                  </div>
                  <p className="font-headline-h2 text-headline-h2 italic text-emerald-800 leading-snug">"{article.quote.text}"</p>
                  <cite className="mt-4 font-label-sm text-label-sm text-tertiary not-italic uppercase tracking-widest">— {article.quote.author}</cite>
                </blockquote>
              )}
            </div>
          </article>

          {/* Right Sidebar (Related) */}
          <aside className="md:col-span-4 space-y-stack-md">
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-stone-200/60 sticky top-32">
              <h3 className="font-label-sm text-label-sm uppercase tracking-widest text-primary mb-6">Related Stories</h3>
              <div className="space-y-8">
                {relatedStories.map(story => (
                  <div key={story.id} className="group cursor-pointer">
                    <div className="aspect-video rounded-lg overflow-hidden mb-4 bg-surface-container">
                      <img alt={story.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src={story.image} />
                    </div>
                    <h4 className="font-headline-h3 text-headline-h3 group-hover:text-primary transition-colors">
                      <Link to={`/article/${story.id}`}>{story.title}</Link>
                    </h4>
                    <p className="font-caption text-caption text-tertiary mt-2">{story.readTime}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-stone-100">
                <h3 className="font-label-sm text-label-sm uppercase tracking-widest text-tertiary mb-4">Newsletter</h3>
                <p className="font-caption text-caption text-on-surface-variant mb-4">Join 24,000 readers who get restorative narratives every Friday.</p>
                <div className="flex gap-2">
                  <input className="flex-1 bg-surface-container-low border-none rounded-lg font-caption px-4 focus:ring-1 focus:ring-primary" placeholder="Email address" type="email" />
                  <button className="bg-primary text-on-primary font-label-sm text-label-sm px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">JOIN</button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </Layout>
  );
}
