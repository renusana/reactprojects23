// project 4 : Random joke with error handling

import { useEffect } from "react";
import { useErrorBoundary } from "react-error-boundary";

export default function JokeError() {
  const { showBoundary } = useErrorBoundary();

  useEffect(() => {
    fetch("https://official-joke-api.appspot.com/random_jokee") // wrong on purpose
      .then((res) => {
        if (!res.ok) {
          throw new Error("Joke API Error");
        }
        return res.json();
      })
      .catch((err) => {
        showBoundary(err); // ✅
      });
  }, []);

  return <h3>Fetching Joke...</h3>;
}
