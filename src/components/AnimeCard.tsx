interface Anime {
  images: {
    jpg: {
      image_url: string;
    };
  };
  titles: Array<{
    title: string;
  }>;
  synopsis: string;
  status: string;
}

const AnimeCard = ({ anime }: { anime: Anime }) => {
  return (
    <>
      <div className="max-w-sm w-full lg:max-w-full lg:flex mt-3">
        <img
          className="object-cover h-48 w-full lg:h-auto lg:w-48 rounded-t lg:rounded-t-none lg:rounded-l"
          src={anime.images.jpg.image_url}
          alt={anime.titles[0].title}
        />
        <div className="border border-gray-400 rounded-lg p-4 flex flex-col justify-between leading-normal">
          <div className="mb-8">
            <div className="text-gray-900 font-bold text-xl mb-2">
              {anime.titles[0].title}
            </div>
            <p className="text-gray-700 text-base">{anime.synopsis}</p>
          </div>
          <div className="flex items-center">
            <div className="text-sm">
              <p className="text-gray-600">{anime.status}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AnimeCard;
