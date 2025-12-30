import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api"
});

export const getArticles = () => api.get("/articles");
export const getArticleById = (id) => api.get(`/articles/${id}`);
