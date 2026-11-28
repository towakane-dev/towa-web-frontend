import Image from "next/image";

export interface CastMember {
  name: string;
  role: string;
  imageUrl: string;
  isDirector?: boolean;
}

interface MovieDetailCastProps {
  cast?: CastMember[];
}

export function MovieDetailCast({ cast = [] }: MovieDetailCastProps) {
  if (cast.length === 0) return null;

  return (
    <section className="mt-7">
      <div className="mb-3 flex items-center justify-between px-gutter">
        <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
          Pemeran &amp; Sutradara
        </h2>
        <button
          type="button"
          className="font-label-md text-label-md text-primary font-semibold hover:underline cursor-pointer"
        >
          Lihat semua
        </button>
      </div>

      <div className="flex overflow-x-auto px-gutter gap-3 pb-1 no-scrollbar">
        {cast.map((person) => (
          <div
            key={person.name}
            className="flex flex-col items-center w-20 shrink-0"
          >
            <div className="relative mb-1.5 h-16 w-16 overflow-hidden rounded-full bg-surface-container">
              <Image
                src={person.imageUrl}
                alt={person.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <span className="font-label-md text-label-md text-on-surface font-semibold text-center truncate w-full">
              {person.name}
            </span>
            <span
              className={`font-body-sm text-body-sm text-center truncate w-full ${
                person.isDirector
                  ? "text-primary font-semibold"
                  : "text-on-surface-variant"
              }`}
            >
              {person.role}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default MovieDetailCast;
