import { useState, useEffect } from 'react';
import axios from 'axios';

function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await axios.get('/api/articles');
      setArticles(response.data.articles);
    } catch (err) {
      setError('Failed to fetch articles');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading articles...</div>;
  }

  return (
    <div className="container">
      <h2>Articles</h2>
      {error && <div className="error">{error}</div>}
      {articles.length === 0 ? (
        <p>No articles yet. Be the first to <a href="/add-article">add one</a>!</p>
      ) : (
        articles.map((article) => (
          <div key={article.id} className="article">
            <h3>{article.title}</h3>
            <p>{article.content}</p>
            <small>
              By {article.author} on {new Date(article.created_at).toLocaleDateString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default ArticleList;