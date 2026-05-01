import React, { useState, useEffect } from 'react';
import { useLoaderData, useActionData, Form, useNavigation, useFetcher } from 'react-router-dom';
import Layout from '../components/Layout';
import { Article } from '../data/api';

export default function Admin() {
  const articles = useLoaderData() as Article[];
  const actionData = useActionData() as { success?: boolean; error?: string } | undefined;
  const navigation = useNavigation();
  const fetcher = useFetcher();

  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [formData, setFormData] = useState<Omit<Article, 'id'>>({
    title: '',
    excerpt: '',
    category: '',
    image: '',
    imageAlt: '',
    readTime: '',
    content: '',
  });
  const [uiError, setUiError] = useState<string | null>(null);

  const isSubmitting = navigation.state === "submitting";

  // Reset form when action is successful
  useEffect(() => {
    if (actionData?.success) {
      setEditingArticle(null);
      setFormData({
        title: '',
        excerpt: '',
        category: '',
        image: '',
        imageAlt: '',
        readTime: '',
        content: '',
      });
      setUiError(null);
    } else if (actionData?.error) {
      setUiError(actionData.error);
    }
  }, [actionData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setFormData({
      title: article.title,
      excerpt: article.excerpt,
      category: article.category,
      image: article.image,
      imageAlt: article.imageAlt,
      readTime: article.readTime,
      content: article.content,
    });
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    fetcher.submit({ intent: 'delete', id }, { method: 'post' });
  };

  return (
    <Layout>
      <main className="max-w-7xl mx-auto px-8 py-stack-lg space-y-stack-lg">
        <h1 className="font-display text-display text-on-surface">Admin Dashboard</h1>

        {(uiError || actionData?.error) && (
          <div className="bg-error-container text-on-error-container p-4 rounded-lg">
            {uiError || actionData?.error}
          </div>
        )}

        {actionData?.success && (
          <div className="bg-primary-container text-on-primary-container p-4 rounded-lg">
            Operation successful!
          </div>
        )}

        {/* Form Section */}
        <section className="bg-surface-container-low p-6 rounded-xl space-y-stack-sm">
          <h2 className="font-headline-h2 text-headline-h2 text-on-surface">
            {editingArticle ? 'Edit Article' : 'Create New Article'}
          </h2>
          <Form method="post" className="space-y-4">
            <input type="hidden" name="intent" value={editingArticle ? 'update' : 'create'} />
            {editingArticle && <input type="hidden" name="id" value={editingArticle.id} />}
            
            <div>
              <label htmlFor="title" className="block font-label-sm text-label-sm text-on-surface-variant">Title</label>
              <input
                id="title"
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full p-2 border rounded bg-surface text-on-surface"
                required
              />
            </div>
            <div>
              <label htmlFor="excerpt" className="block font-label-sm text-label-sm text-on-surface-variant">Excerpt</label>
              <input
                id="excerpt"
                type="text"
                name="excerpt"
                value={formData.excerpt}
                onChange={handleInputChange}
                className="w-full p-2 border rounded bg-surface text-on-surface"
                required
              />
            </div>
            <div>
              <label htmlFor="category" className="block font-label-sm text-label-sm text-on-surface-variant">Category</label>
              <input
                id="category"
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full p-2 border rounded bg-surface text-on-surface"
                required
              />
            </div>
            <div>
              <label htmlFor="image" className="block font-label-sm text-label-sm text-on-surface-variant">Image URL</label>
              <input
                id="image"
                type="text"
                name="image"
                value={formData.image}
                onChange={handleInputChange}
                className="w-full p-2 border rounded bg-surface text-on-surface"
                required
              />
            </div>
            <div>
              <label htmlFor="imageAlt" className="block font-label-sm text-label-sm text-on-surface-variant">Image Alt</label>
              <input
                id="imageAlt"
                type="text"
                name="imageAlt"
                value={formData.imageAlt}
                onChange={handleInputChange}
                className="w-full p-2 border rounded bg-surface text-on-surface"
                required
              />
            </div>
            <div>
              <label htmlFor="readTime" className="block font-label-sm text-label-sm text-on-surface-variant">Read Time</label>
              <input
                id="readTime"
                type="text"
                name="readTime"
                value={formData.readTime}
                onChange={handleInputChange}
                className="w-full p-2 border rounded bg-surface text-on-surface"
                required
              />
            </div>
            <div>
              <label htmlFor="content" className="block font-label-sm text-label-sm text-on-surface-variant">Content</label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                className="w-full p-2 border rounded bg-surface text-on-surface"
                rows={5}
                required
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-primary text-on-primary px-6 py-2 rounded-full hover:bg-on-primary-fixed-variant transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : (editingArticle ? 'Update' : 'Create')}
              </button>
              {editingArticle && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingArticle(null);
                    setFormData({
                      title: '',
                      excerpt: '',
                      category: '',
                      image: '',
                      imageAlt: '',
                      readTime: '',
                      content: '',
                    });
                  }}
                  className="bg-outline text-on-surface px-6 py-2 rounded-full hover:bg-surface-container-high transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </Form>
        </section>

        {/* List Section */}
        <section className="space-y-stack-sm">
          <h2 className="font-headline-h2 text-headline-h2 text-on-surface">Existing Articles</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-2">Title</th>
                  <th className="py-2">Category</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map(article => (
                  <tr key={article.id} className="border-b hover:bg-surface-container-lowest">
                    <td className="py-3 font-body-md text-body-md text-on-surface">{article.title}</td>
                    <td className="py-3 font-body-sm text-body-sm text-on-surface-variant">{article.category}</td>
                    <td className="py-3 flex gap-2">
                      <button
                        onClick={() => handleEdit(article)}
                        className="text-primary hover:underline font-label-sm text-label-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(article.id)}
                        className="text-error hover:underline font-label-sm text-label-sm"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </Layout>
  );
}
