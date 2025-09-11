import { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import { shortenUrl, searchUrl } from "./services/urlService";
import { useMutation } from "@tanstack/react-query";

function UrlInput() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const shortenUrlMutation = useMutation({
    mutationFn: shortenUrl,
    onSuccess: () => {
      alert("URL shortened successfully");
      setUrl("");
    },
    onError: () => {
      alert("Error shortening URL");
    },
  });

  const searchUrlMutation = useMutation({
    mutationFn: searchUrl,
    onSuccess: () => {
      alert("URL searched successfully");
      setShortUrl("");
    },
    onError: () => {
      alert("Error searching URL");
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (url.trim()) {
      shortenUrlMutation.mutate(url.trim());
    }
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (shortUrl.trim()) {
      searchUrlMutation.mutate(shortUrl.trim());
    }
  };

  const copyToClipboard = () => {
    if (shortenUrlMutation.data?.data.url_shorter) {
      navigator.clipboard.writeText(shortenUrlMutation.data.data.url_shorter);
      alert("URL copiada al portapapeles!");
    }
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="url-shortener max-w-2xl mx-auto p-10 text-center bg-white text-black shadow-xl rounded-lg">
            <h2 className="text-4xl mb-10 font-extrabold text-gray-800">
              URL Shortener
            </h2>

            <div className="section mb-10 p-8 bg-gray-50 rounded-lg border border-gray-300">
              <h3 className="text-2xl mb-6 font-semibold text-gray-700">
                Shorten URL
              </h3>
              <form onSubmit={handleSubmit} className="url-form mb-6">
                <div className="input-group flex gap-4 items-center justify-center">
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Enter your URL here... (e.g. www.facebook.com)"
                    className="url-input flex-1 min-w-[300px] max-w-[450px] px-5 py-3 text-lg border border-gray-300 rounded-md bg-white text-gray-800 focus:outline-none focus:border-blue-500 shadow-sm"
                    required
                    disabled={shortenUrlMutation.isPending}
                  />
                  <button
                    type="submit"
                    className="submit-btn px-6 py-3 text-lg font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md"
                    disabled={shortenUrlMutation.isPending || !url.trim()}
                  >
                    {shortenUrlMutation.isPending
                      ? "Processing..."
                      : "Shorten URL"}
                  </button>
                </div>
              </form>

              {shortenUrlMutation.error && (
                <div className="error my-4 p-4 bg-red-100 border border-red-200 rounded-md text-red-800">
                  <p>❌ {shortenUrlMutation.error.message}</p>
                </div>
              )}

              {shortenUrlMutation.data?.message &&
                !shortenUrlMutation.error && (
                  <div className="message my-4 p-4 bg-green-100 border border-green-200 rounded-md text-green-800">
                    <p>✅ {shortenUrlMutation.data.message}</p>
                  </div>
                )}

              {shortenUrlMutation.data?.data.url_shorter && (
                <div className="result mt-6 p-6 bg-white border border-blue-500 rounded-md text-black">
                  <h3 className="mb-3 text-lg font-semibold text-gray-700">
                    Shortened URL
                  </h3>
                  <div className="shortened-url flex gap-4 items-center justify-center">
                    <input
                      type="text"
                      value={shortenUrlMutation.data.data.url_shorter}
                      readOnly
                      className="result-input flex-1 min-w-[250px] max-w-[400px] px-5 py-3 text-base border border-blue-500 rounded-md bg-white text-gray-800 text-center shadow-sm"
                    />
                    <button
                      onClick={copyToClipboard}
                      className="copy-btn px-5 py-3 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 shadow-md"
                    >
                      Copiar
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="separator h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent my-10 relative">
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-gray-400 px-3 text-lg">
                ○
              </div>
            </div>

            <div className="section mb-10 p-8 bg-gray-50 rounded-lg border border-gray-300">
              <h3 className="text-2xl mb-6 font-semibold text-gray-700">
                Search Original URL
              </h3>
              <form onSubmit={handleSearchSubmit} className="url-form mb-6">
                <div className="input-group flex gap-4 items-center justify-center">
                  <input
                    type="text"
                    value={shortUrl}
                    onChange={(e) => setShortUrl(e.target.value)}
                    placeholder="Enter the shortened URL... (e.g. http://localhost:3000/abc123)"
                    className="url-input flex-1 min-w-[300px] max-w-[450px] px-5 py-3 text-lg border border-gray-300 rounded-md bg-white text-gray-800 focus:outline-none focus:border-blue-500 shadow-sm"
                    required
                    disabled={searchUrlMutation.isPending}
                  />
                  <button
                    type="submit"
                    className="search-btn px-6 py-3 text-lg font-medium bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 shadow-md"
                    disabled={searchUrlMutation.isPending || !shortUrl.trim()}
                  >
                    {searchUrlMutation.isPending
                      ? "Searching..."
                      : "Search and Open"}
                  </button>
                </div>
              </form>

              {searchUrlMutation.error && (
                <div className="error my-4 p-4 bg-red-100 border border-red-200 rounded-md text-red-800">
                  <p>❌ {searchUrlMutation.error.message}</p>
                </div>
              )}

              {searchUrlMutation.data?.message && !searchUrlMutation.error && (
                <div className="message my-4 p-4 bg-green-100 border border-green-200 rounded-md text-green-800">
                  <p>✅ {searchUrlMutation.data.message}</p>
                </div>
              )}
            </div>
          </div>
        }
      />
    </Routes>
  );
}

export default UrlInput;
