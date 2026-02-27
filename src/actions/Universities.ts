export const GetUniversities = async (
  searchParams?: string,
  limit?: number,
  skip?: number,
) => {
  const base = "http://localhost:3000/api/university";
  const params = new URLSearchParams(searchParams ?? "");
  if (limit != null) {
    params.set("limit", String(limit));
  }
  if (skip != null) {
    params.set("skip", String(skip));
  }

  const url = params.toString() ? `${base}?${params.toString()}` : base;

  const res = await fetch(url, {
    next: { tags: ["universities"], revalidate: 60 },
  });
  const data = await res.json();
  return data.result;
};
