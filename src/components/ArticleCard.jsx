import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  return (
    <div className="article-card">
      <h3>{article.title}</h3>

      <p className="meta">
        {article.type === "updated" ? "AI Updated" : "Original"}
      </p>

      <Link to={`/article/${article.id}`}>
        Read More →
      </Link>
    </div>
  );
}
