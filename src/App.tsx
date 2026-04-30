import { createBrowserRouter, RouterProvider, LoaderFunctionArgs } from 'react-router-dom';
import Home from './pages/Home';
import Article from './pages/Article';
import ComingSoon from './pages/ComingSoon';
import { getArticles, getArticleById } from './data/api';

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
]);

function App() {
  return <RouterProvider router={router} />
}

export default App
