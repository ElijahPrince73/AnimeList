const req = (query: string, page: number) => {
  const params = new URLSearchParams({
    page: page.toString(),
    order_by: "popularity",
    sort: "asc",
  });

  if (query) {
    params.append("q", query);
  }

  return `https://api.jikan.moe/v4/anime?${params}`;
};

export default req;
