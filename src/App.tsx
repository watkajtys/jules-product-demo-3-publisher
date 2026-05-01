import { createBrowserRouter, RouterProvider, LoaderFunctionArgs } from 'react-router-dom';
import Home from './pages/Home';
import Article from './pages/Article';
import ComingSoon from './pages/ComingSoon';
import Admin from './pages/Admin';
import { getArticles, getArticleById, createArticle, updateArticle, deleteArticle } from './data/api';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    loader: async () => {
      return getArticles();
    }
  },
  {
    path: "/article/:id",
    element: <Article />,
    loader: async ({ params }: LoaderFunctionArgs) => {
      const id = params.id;
      if (!id) throw new Error("Article ID is required");
      
      const article = await getArticleById(id);
      const allArticles = await getArticles();
      const relatedStories = allArticles.filter(a => a.id !== id).slice(0, 2);
      return { article, relatedStories };
    }
  },
  {
    path: "/coming-soon",
    element: <ComingSoon />,
  },
  {
    path: "/admin",
    element: <Admin />,
    loader: async () => {
      return getArticles();
    },
    action: async ({ request }) => {
      const formData = await request.formData();
      const intent = formData.get("intent");
      const id = formData.get("id") as string;

      if (intent === "delete") {
        try {
          await deleteArticle(id);
          return { success: true };
        } catch (err) {
          return { error: err instanceof Error ? err.message : "Failed to delete article" };
        }
      }

      const articleData = {
        title: formData.get("title") as string,
        excerpt: formData.get("excerpt") as string,
        category: formData.get("category") as string,
        image: formData.get("image") as string,
        imageAlt: formData.get("imageAlt") as string,
        readTime: formData.get("readTime") as string,
        content: formData.get("content") as string,
      };

      try {
        if (intent === "update") {
          await updateArticle(id, articleData);
        } else if (intent === "create") {
          await createArticle(articleData);
        }
        return { success: true };
      } catch (err) {
        return { error: err instanceof Error ? err.message : "Failed to save article" };
      }
    }
  },
]);

function App() {
  return <RouterProvider router={router} />
}

export default App
