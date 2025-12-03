import { useParams } from "react-router-dom";

export default function NoMatch() {
    // "splat"/wildcard routes are shown with "*". They match any portion of the URL not matched by earlier routes, typically used for 404 page.
  const params = useParams();
  const path = params["*"]; // splat route

  return (
    <h1>404 - No page found for: {path}</h1>
  );
}
