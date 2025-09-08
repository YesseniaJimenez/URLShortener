import { useState } from "react";

function UrlInput() {
  const [url, setUrl] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (url.trim()) {
      setIsLoading(true);
      try {
        setTimeout(() => {
          setShortenedUrl(`https://short.ly/${Math.random().toString(36)}`);
          setIsLoading(false);
        }, 1000);
      } catch (error) {
        console.error("Error shortening URL:", error);
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="url-shortener">
      <h2>Acortar URL</h2>
      <form onSubmit={handleSubmit} className="url-form">
        <div className="input-group">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Ingresa tu URL aquí..."
            className="url-input"
            required
            disabled={isLoading}
          />
          <button
            type="submit"
            className="submit-btn"
            disabled={isLoading || !url.trim()}
          >
            {isLoading ? "Procesando..." : "Acortar URL"}
          </button>
        </div>
      </form>

      {shortenedUrl && (
        <div className="result">
          <h3>URL Acortada:</h3>
          <div className="shortened-url">
            <input
              type="text"
              value={shortenedUrl}
              readOnly
              className="result-input"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default UrlInput;
