import { useParams } from "react-router";
import { useState, useEffect } from "react";
import AnimeCard from "./AnimeCard";

const AnimeDetails = () => {
  const [animeDetails, setAnimeDetails] = useState(null);
  const params = useParams();

  useEffect(() => {
    const fetchAnimeDetails = async () => {
      const url = `https://api.jikan.moe/v4/anime/${params.id}`;

      try {
        const resp = await fetch(url);
        const res = await resp.json();
        setAnimeDetails(res.data);
      } catch (error) {
        console.log("error", error);
      }
    };
    fetchAnimeDetails();
  }, [params.id]);

  if (animeDetails === null) {
    return <div className="text-black">Loading...</div>;
  }
  return <AnimeCard anime={animeDetails} />;
};

export default AnimeDetails;
