const loadPostsButton = document.querySelector("#loadPosts");
const apiStatus = document.querySelector("#apiStatus");
const postsContainer = document.querySelector("#posts");
const POSTS_ENDPOINT = "https://jsonplaceholder.typicode.com/posts?_limit=6";

function renderPosts(posts) {
  postsContainer.replaceChildren();

  posts.forEach((post) => {
    const article = document.createElement("article");
    article.className = "post-card";

    const label = document.createElement("span");
    label.textContent = `Post #${post.id}`;

    const heading = document.createElement("h2");
    heading.textContent = post.title;

    const description = document.createElement("p");
    description.textContent = post.body;

    article.append(label, heading, description);
    postsContainer.append(article);
  });
}

async function loadPosts() {
  loadPostsButton.disabled = true;
  apiStatus.textContent = "Loading posts…";
  postsContainer.replaceChildren();

  try {
    const response = await fetch(POSTS_ENDPOINT);
    if (!response.ok) {
      throw new Error(`The API responded with status ${response.status}.`);
    }

    const posts = await response.json();
    if (!Array.isArray(posts) || posts.length === 0) {
      apiStatus.textContent = "The API returned no posts.";
      return;
    }

    renderPosts(posts);
    apiStatus.textContent = `Successfully loaded ${posts.length} posts from JSONPlaceholder.`;
  } catch (error) {
    apiStatus.textContent = "Unable to load posts. Check your internet connection and try again.";
    console.error("API request failed:", error);
  } finally {
    loadPostsButton.disabled = false;
  }
}

loadPostsButton.addEventListener("click", loadPosts);
