import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getArticleById } from "../api/articleApi";

export default function ArticleDetails() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    getArticleById(id)
      .then(res => setArticle(res.data))
      .catch(console.error);
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <div className="details">
      <h1>{article.title}</h1>
      <span className="badge">
        {article.type === "updated" ? "AI Updated" : "Original"}
      </span>

      <article
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </div>
  );
}
