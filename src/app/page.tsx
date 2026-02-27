import { GetUniversities } from "@/actions/Universities";
import HomeClient from "@/components/sections/HomeClient";
import UniversityGrid from "@/components/sections/UniversityGrid";
import { University } from "@/types/type";

interface HomePageProps {
  // allow promise form since Next can provide a promise in newer versions
  searchParams?:
    | { [key: string]: string | string[] | undefined }
    | Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: HomePageProps) {
  // await the params object in case it's a promise (avoids runtime error)
  const paramsObj = searchParams ? await searchParams : undefined;

  // convert object to query string
  const params = new URLSearchParams();
  if (paramsObj) {
    Object.entries(paramsObj).forEach(([key, val]) => {
      if (typeof val === "string") {
        params.set(key, val);
      } else if (Array.isArray(val)) {
        val.forEach((v) => params.append(key, v));
      }
    });
  }

  // fetch the first page of results server-side so users see content immediately
  const universities: University[] = await GetUniversities(
    params.toString(),
    10,
    0,
  );

  return (
    <HomeClient>
      <div
        className="bg-white h-full max-h-[calc(100vh-110px)] rounded-2xl shadow-xl border-white border-16 overflow-y-auto [&::-webkit-scrollbar]:w-1
            [&::-webkit-scrollbar-thumb]:bg-gray-300 
            [&::-webkit-scrollbar-thumb]:rounded-full"
      >
        <UniversityGrid
          initialParams={params.toString()}
          initialData={universities}
        />
      </div>
    </HomeClient>
  );
}
