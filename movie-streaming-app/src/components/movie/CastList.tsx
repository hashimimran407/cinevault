"use client";
import Image from "next/image";
import { profileUrl } from "@/lib/utils";
import { TMDBCastMember } from "@/lib/tmdb";

interface CastListProps {
  cast: TMDBCastMember[];
}

export function CastList({ cast }: CastListProps) {
  if (!cast || !cast.length) return null;

  return (
    <div className="space-y-3">
      <h3 className="text-white font-bold text-lg">Top Cast</h3>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {cast.slice(0, 15).map((member) => (
          <div key={member.id} className="flex-shrink-0 w-24 text-center">
            <div className="w-20 h-20 mx-auto rounded-full overflow-hidden bg-[#1E293B] ring-2 ring-white/10 relative">
              <Image
                src={profileUrl(member.profile_path)}
                alt={member.name}
                fill
                sizes="80px"
                className="object-cover"
              />
            </div>
            <p className="text-white text-xs font-semibold mt-2 truncate">{member.name}</p>
            <p className="text-white/40 text-[11px] truncate">{member.character}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
