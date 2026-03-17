import { useEffect, useState } from "react";

function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("https://newsapi.org/v2/top-headlines?country=in&apiKey=a032e0b525c1411986f500f9cc67246c")
      .then(res => res.json())
      .then(data => setArticles(data.articles));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Latest News</h1>

      {articles.map((item, index) => (
        <div key={index} style={{ marginBottom: "20px" }}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}

export default App;