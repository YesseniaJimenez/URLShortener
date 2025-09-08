import { useReducer } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";

const initialState = {
  url: "",
  shortenedUrl: "",
  isLoading: false,
  error: "",
  message: "",
  shortUrl: "",
  isSearching: false,
  searchError: "",
  searchMessage: "",
};

function reducer(state: any, action: any) {
  switch (action.type) {
    case "SET_URL":
      return { ...state, url: action.payload };
    case "SET_SHORTENED_URL":
      return { ...state, shortenedUrl: action.payload };
    case "SET_IS_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "SET_MESSAGE":
      return { ...state, message: action.payload };
    case "SET_SHORT_URL":
      return { ...state, shortUrl: action.payload };
    case "SET_IS_SEARCHING":
      return { ...state, isSearching: action.payload };
    case "SET_SEARCH_ERROR":
      return { ...state, searchError: action.payload };
    case "SET_SEARCH_MESSAGE":
      return { ...state, searchMessage: action.payload };
    default:
      return state;
  }
}

function UrlInput() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.url.trim()) {
      dispatch({ type: "SET_IS_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: "" });
      dispatch({ type: "SET_MESSAGE", payload: "" });
      dispatch({ type: "SET_SHORTENED_URL", payload: "" });

      try {
        const response = await fetch("http://localhost:3000/shorten", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url: state.url.trim() }),
        });

        const data = await response.json();

        if (response.ok) {
          dispatch({
            type: "SET_SHORTENED_URL",
            payload: data.data.url_shorter,
          });
          dispatch({ type: "SET_MESSAGE", payload: data.message });

          setTimeout(() => {
            dispatch({ type: "SET_URL", payload: "" });
            dispatch({ type: "SET_SHORTENED_URL", payload: "" });
            dispatch({ type: "SET_MESSAGE", payload: "" });
          }, 10000);
        } else {
          dispatch({
            type: "SET_ERROR",
            payload: data.error || "Error al shorten la URL",
          });
        }
      } catch (error) {
        console.error("Error shortening URL:", error);
        dispatch({
          type: "SET_ERROR",
          payload: "Connection error. Make sure the server is working.",
        });
      } finally {
        dispatch({ type: "SET_IS_LOADING", payload: false });
      }
    }
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state.shortUrl.trim()) {
      window.location.href = `http://localhost:3000/${state.shortUrl.trim()}`;
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(state.shortenedUrl);
    alert("URL copied to clipboard!");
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
                    value={state.url}
                    onChange={(e) =>
                      dispatch({ type: "SET_URL", payload: e.target.value })
                    }
                    placeholder="Enter your URL here... (e.g. www.facebook.com)"
                    className="url-input flex-1 min-w-[300px] max-w-[450px] px-5 py-3 text-lg border border-gray-300 rounded-md bg-white text-gray-800 focus:outline-none focus:border-blue-500 shadow-sm"
                    required
                    disabled={state.isLoading}
                  />
                  <button
                    type="submit"
                    className="submit-btn px-6 py-3 text-lg font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md"
                    disabled={state.isLoading || !state.url.trim()}
                  >
                    {state.isLoading ? "Processing..." : "Shorten URL"}
                  </button>
                </div>
              </form>

              {state.error && (
                <div className="error my-4 p-4 bg-red-100 border border-red-200 rounded-md text-red-800">
                  <p>❌ {state.error}</p>
                </div>
              )}

              {state.message && !state.error && (
                <div className="message my-4 p-4 bg-green-100 border border-green-200 rounded-md text-green-800">
                  <p>✅ {state.message}</p>
                </div>
              )}

              {state.shortenedUrl && (
                <div className="result mt-6 p-6 bg-white border border-blue-500 rounded-md text-black">
                  <h3 className="mb-3 text-lg font-semibold text-gray-700">
                    Shortened URL
                  </h3>
                  <div className="shortened-url flex gap-4 items-center justify-center">
                    <input
                      type="text"
                      value={state.shortenedUrl}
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
                    value={state.shortUrl}
                    onChange={(e) =>
                      dispatch({
                        type: "SET_SHORT_URL",
                        payload: e.target.value,
                      })
                    }
                    placeholder="Enter the shortened URL... (e.g. http://localhost:3000/abc123)"
                    className="url-input flex-1 min-w-[300px] max-w-[450px] px-5 py-3 text-lg border border-gray-300 rounded-md bg-white text-gray-800 focus:outline-none focus:border-blue-500 shadow-sm"
                    required
                    disabled={state.isSearching}
                  />
                  <button
                    type="submit"
                    className="search-btn px-6 py-3 text-lg font-medium bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 shadow-md"
                    disabled={state.isSearching || !state.shortUrl.trim()}
                  >
                    {state.isSearching ? "Searching..." : "Search and Open"}
                  </button>
                </div>
              </form>

              {state.searchError && (
                <div className="error my-4 p-4 bg-red-100 border border-red-200 rounded-md text-red-800">
                  <p>❌ {state.searchError}</p>
                </div>
              )}

              {state.searchMessage && !state.searchError && (
                <div className="message my-4 p-4 bg-green-100 border border-green-200 rounded-md text-green-800">
                  <p>✅ {state.searchMessage}</p>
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
