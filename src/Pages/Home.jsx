import { useEffect, useState } from "react";
import NavBar from "../Components/NavBar";

const POSTS_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

function Home() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController(); 

    async function fetchPosts() {
      setIsLoading(true); 
      setError(""); 
      
      try {
        const response = await fetch(POSTS_URL, { 
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        setPosts(data);
      } catch (fetchError) {
        if (!controller.signal.aborted) {
          setError(fetchError.message || "Unable to load posts.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, [reloadCount]);

  return (
    <>
      <NavBar />
      <main className="home-page">
        <section className="posts-section" aria-labelledby="posts-heading">
          <div className="posts-header">
            <div>
              <p className="eyebrow">React + Fetch API</p>
              <h1 id="posts-heading">Posts from a public API</h1>
              <p>
                This example uses <code>useEffect</code> to load data. No API key
                is needed.
              </p>
            </div>
            <button
              className="refresh-button"
              onClick={() => setReloadCount((count) => count + 1)}
              disabled={isLoading}
              type="button"
            >
              {isLoading ? "Loading..." : "Refresh posts"}
            </button>
          </div>

          {isLoading && <p role="status">Loading posts...</p>}

          {error && (
            <div className="error-message" role="alert">
              <p>Could not load posts: {error}</p>
              <button
                className="refresh-button"
                onClick={() => setReloadCount((count) => count + 1)}
                type="button"
              >
                Try again
              </button>
            </div>
          )}

          {!isLoading && !error && (
            <ul className="posts-list">
              {posts.map((post) => (
                <li className="post-card" key={post.id}>
                  <h2>{post.title}</h2>
                  <p>{post.body}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </>
  );
}

export default Home;
