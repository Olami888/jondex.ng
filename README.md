# React Fetch API example

This Vite + React project demonstrates fetching public sample posts from the
Home page. It uses `useEffect` and the browser's built-in `fetch` API, so no
API key or additional package is needed.

## Run the project

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. The Home page displays loading and error
states and has a button to request the posts again.

The data comes from JSONPlaceholder:
`https://jsonplaceholder.typicode.com/posts?_limit=5`
