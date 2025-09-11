import { create } from "zustand";

type State = {
  url: string;
  shortenedUrl: string;
  isLoading: boolean;
  error: string | null;
  message: string | null;
  shortUrl: string;
  isSearching: boolean;
  searchError: string | null;
  searchMessage: string | null;
};

type Actions = {
  setUrl: (v: string) => void;
  setShortenedUrl: (v: string) => void;
  setIsLoading: (v: boolean) => void;
  setError: (v: string | null) => void;
  setMessage: (v: string | null) => void;
  setShortUrl: (v: string) => void;
};

export const useUrlStore = create<State & Actions>((set) => ({
  url: "",
  shortenedUrl: "",
  isLoading: false,
  error: null,
  message: null,
  shortUrl: "",
  isSearching: false,
  searchError: null,
  searchMessage: null,

  setUrl: (v) => set({ url: v }),
  setShortenedUrl: (v) => set({ shortenedUrl: v }),
  setIsLoading: (v) => set({ isLoading: v }),
  setError: (v) => set({ error: v }),
  setMessage: (v) => set({ message: v }),
  setShortUrl: (v) => set({ shortUrl: v }),
}));
