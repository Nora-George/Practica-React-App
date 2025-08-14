import { useState, useEffect } from "react";

const SearchPosts = () => {
  const [query, setQuery] = useState("");
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${query}`)
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error fetching data: ", error));
  }, [query]); // se agrega query al array de dependencias

  return (
    <div className="bg-black min-h-screen w-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-white text-center">Búsqueda de palabras</h1>
      
      <input
        type="text"
        placeholder="Buscar por título"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mb-6 p-2 border border-gray-300 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full">
        {posts.map((post) => (
          <li
            key={post.id}
            className="bg-gray-100 p-4 rounded shadow hover:bg-gray-200 transition-colors text-black"
          >
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchPosts;
