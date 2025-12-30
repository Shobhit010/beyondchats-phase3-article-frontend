# BeyondChats Articles Frontend (Phase 3)

A modern **React.js frontend** that consumes a Laravel backend API to display **original and AI-updated articles** in a clean, responsive, and professional UI.

This project represents **Phase 3** of the BeyondChats assignment and focuses on **frontend integration, UI clarity, and production-ready structure**.

---

 # BeyondChats — Articles Frontend (Phase 3)

 A small React frontend built with Vite that consumes a Laravel REST API to display original and AI-updated articles in a clean, responsive UI.

 ## Overview

 - Fetch articles from a Laravel backend and show them in a list.
 - View full article content on a details page.
 - Distinguish between original and AI-updated articles.

 ## Tech stack

 - React
 - Vite
 - Axios
 - React Router DOM
 - Plain CSS

 ## Project structure

 src/
 ├── api/
 │   └── articleApi.js
 ├── components/
 │   ├── Header.jsx
 │   ├── ArticleCard.jsx
 │   └── ArticleList.jsx
 ├── pages/
 │   ├── Home.jsx
 │   └── ArticleDetails.jsx
 ├── App.jsx
 ├── main.jsx
 └── index.css

 ## API

 Example endpoints (replace with your backend URL):

 GET https://api.yourdomain.com/api/articles
 GET https://api.yourdomain.com/api/articles/{id}

 Example response:

 ```json
 {
   "_id": "123",
   "title": "Sample Article",
   "content": "<p>Article content</p>",
   "created_at": "2024-01-01T00:00:00Z",
   "updated_at": "2024-01-02T00:00:00Z",
   "type": "original"
 }
 ```

 The app expects HTML in the `content` field and renders it using `dangerouslySetInnerHTML`. Only use this with trusted content.

 To configure the API base URL, edit [src/api/articleApi.js](src/api/articleApi.js).

 ## Installation

 Install dependencies:

 ```bash
 npm install
 ```

 Start the development server:

 ```bash
 npm run dev
 ```

 Open http://localhost:5173 in your browser.

 ## Scripts

 - `npm run dev` — start dev server
 - `npm run build` — build for production
 - `npm run preview` — locally preview production build

 ## Notes

 - The frontend uses `axios` for API calls and `react-router-dom` for routing.
 - If the backend uses authentication or different routes, update [src/api/articleApi.js](src/api/articleApi.js) accordingly.

 ## Optional enhancements

 - Tabs or filters for Original / AI-updated articles
 - Search and pagination
 - Skeleton loaders and better error handling
 - Dark mode and accessibility improvements

 ## Author

 Shobhit Poddar — Frontend & Full Stack Developer

 ## License

 This project is licensed under the MIT License.
