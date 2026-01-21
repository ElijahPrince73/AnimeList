import { useEffect, useState } from "react";
import AnimeCard from "./components/AnimeCard";
import "./App.css";
import { Link } from "react-router-dom";
import request from "./requests/URLBuilder";

interface Anime {
  mal_id: number;
  images: { [key: string]: unknown };
  titles: Array<{ type: string; title: string }>;
  synopsis: string | null;
  status: string;
  [key: string]: string | number | boolean | null | unknown;
}

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set a timer to update the debounced value after the delay
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup function to clear the timer if the value changes again
    // before the delay has passed
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]); // Rerun the effect if value or delay changes

  return debouncedValue;
}

function App() {
  const [list, setList] = useState<Anime[]>([]);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedQuery = useDebounce(searchTerm, 500); // 500ms delay

  useEffect(() => {
    const fetchAnimeList = async () => {
      const url = request("", page);

      try {
        const resp = await fetch(url);

        const res = await resp.json();
        setList(res.data);
      } catch (error) {
        console.log("error", error);
      }
    };

    fetchAnimeList();
  }, [page]);

  const searchAnime = async (query: string) => {
    const url = request(query, 1);
    setTimeout(async () => {
      try {
        const resp = await fetch(url);
        const res = await resp.json();
        setList(res.data);
      } catch (error) {
        console.log("error", error);
      }
    }, 1500);
  };

  useEffect(() => {
    if (debouncedQuery) {
      searchAnime(searchTerm);
    }
  }, [debouncedQuery]);

  const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  if (list.length === 0) {
    return <div>Loading</div>;
  }

  return (
    <div className="App">
      <div>
        <h1 className="text-4xl font-bold underline">Anime List</h1>
        <input
          type="text"
          placeholder="Search Anime..."
          className="border border-gray-400 rounded-lg p-2 mt-4 mb-4"
          onChange={onSearch}
        />
      </div>
      {list.map((anime) => (
        <Link key={anime.mal_id} to={`/${anime.mal_id}`}>
          <AnimeCard anime={anime} />
        </Link>
      ))}
      <button className="text-black" onClick={() => setPage(page + 1)}>
        Load More
      </button>
      {page > 1 && (
        <button className="text-black" onClick={() => setPage(page - 1)}>
          Previous Page
        </button>
      )}
    </div>
  );
}

export default App;
