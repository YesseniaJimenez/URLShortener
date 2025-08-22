import { useState } from "react";
import "./App.css";

function UrlInput() {
  const [url, setUrl] = useState("");
  const [shortenedUrl, setShortenedUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [shortUrl, setShortUrl] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [searchMessage, setSearchMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (url.trim()) {
      setIsLoading(true);
      setError("");
      setMessage("");
      setShortenedUrl("");

      try {
        const response = await fetch("http://localhost:3000/shorten", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url: url.trim() }),
        });

        const data = await response.json();

        if (response.ok) {
          setShortenedUrl(data.data.url_shorter);
          setMessage(data.message);

          setTimeout(() => {
            setUrl("");
            setShortenedUrl("");
            setMessage("");
          }, 10000);
        } else {
          setError(data.error || "Error al shorten la URL");
        }
      } catch (error) {
        console.error("Error shortening URL:", error);
        setError("Connection error. Make sure the server is working.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (shortUrl.trim()) {
      setIsSearching(true);
      setSearchError("");
      setSearchMessage("");

      try {
        const response = await fetch("http://localhost:3000/get-original", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ urlShorter: shortUrl.trim() }),
        });

        const data = await response.json();

        if (response.ok) {
          setSearchMessage(`Redirecting to: ${data.data.url}`);
          setTimeout(() => {
            window.open(data.data.url, "_blank");
            setShortUrl("");
            setSearchMessage("");
          }, 1000);
        } else {
          setSearchError(data.error || "Error al buscar la URL");
        }
      } catch (error) {
        console.error("Error searching URL:", error);
        setSearchError("Connection error. Make sure the server is working.");
      } finally {
        setIsSearching(false);
      }
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortenedUrl);
    alert("URL copied to clipboard!");
  };

  return (
    <div className="url-shortener">
      <h2>URL Shortener</h2>

      <div className="section">
        <h3>Shorten URL</h3>
        <form onSubmit={handleSubmit} className="url-form">
          <div className="input-group">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter your URL here... (e.g. www.facebook.com)"
              className="url-input"
              required
              disabled={isLoading}
            />
            <button
              type="submit"
              className="submit-btn"
              disabled={isLoading || !url.trim()}
            >
              {isLoading ? "Processing..." : "Shorten URL"}
            </button>
          </div>
        </form>

        {error && (
          <div className="error">
            <p style={{ color: "red" }}>❌ {error}</p>
          </div>
        )}

        {message && !error && (
          <div className="message">
            <p style={{ color: "green" }}>✅ {message}</p>
          </div>
        )}

        {shortenedUrl && (
          <div className="result">
            <h3>Shortened URL</h3>
            <div className="shortened-url">
              <input
                type="text"
                value={shortenedUrl}
                readOnly
                className="result-input"
              />
              <button
                onClick={copyToClipboard}
                className="copy-btn"
                style={{ marginLeft: "10px", padding: "5px 10px" }}
              >
                Copiar
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="separator"></div>

      <div className="section">
        <h3>Search Original URL</h3>
        <form onSubmit={handleSearchSubmit} className="url-form">
          <div className="input-group">
            <input
              type="text"
              value={shortUrl}
              onChange={(e) => setShortUrl(e.target.value)}
              placeholder="Enter the shortened URL... (e.g. http://localhost:3000/abc123)"
              className="url-input"
              required
              disabled={isSearching}
            />
            <button
              type="submit"
              className="search-btn"
              disabled={isSearching || !shortUrl.trim()}
            >
              {isSearching ? "Searching..." : "Search and Open"}
            </button>
          </div>
        </form>

        {searchError && (
          <div className="error">
            <p style={{ color: "red" }}>❌ {searchError}</p>
          </div>
        )}

        {searchMessage && !searchError && (
          <div className="message">
            <p style={{ color: "green" }}>✅ {searchMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default UrlInput;
