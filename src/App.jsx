// To render the error boundary jsx file 

import { ErrorBoundary } from "react-error-boundary";

import CounterError from "./projects/counter-error/CounterError";
import ApiError from "./projects/api-error/ApiError";
import FormError from "./projects/form-error/FormError";
import JokeError from "./projects/joke-error/JokeError";

function Fallback({ error, resetErrorBoundary }) {
  return (
    <div className="alert alert-danger">
      <h5>Error occurred</h5>
      <p>{error.message}</p>
      <button className="btn btn-dark" onClick={resetErrorBoundary}  style={{ backgroundColor: "gray", color: "white" }}>
        Try Again
      </button>
    </div>
  );
}

function App() {
  return (
    <div className="container mt-4">
      <h1 style={{ color: "darkred" }}>Error Boundary projects</h1>
      <h2>Error Boundary with Counter</h2>
      <ErrorBoundary FallbackComponent={Fallback}>
        <CounterError />
      </ErrorBoundary>

      <hr />
      <h2>API Fetch Error Boundary </h2>
      <ErrorBoundary FallbackComponent={Fallback}>
        <ApiError />
      </ErrorBoundary>

      <hr />
      <h2>Form Submission Error</h2>
      <ErrorBoundary FallbackComponent={Fallback}>
        <FormError />
      </ErrorBoundary>

      <hr />

      <h2>Random Joke Generator</h2>
      <ErrorBoundary FallbackComponent={Fallback}>
        <JokeError />
      </ErrorBoundary>

    </div>
  );
}

export default App;
