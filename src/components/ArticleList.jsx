import { useEffect, useState } from "react";
import { getArticles } from "../api/articleApi";
import ArticleCard from "./ArticleCard";

export default function ArticleList() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    getArticles()
      .then(res => setArticles(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="grid">
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
