
import { Work } from "@/types/works";
import Image from "next/image";
import Link from "next/link";

type Props = {
  work: Work;
};

const WorkCard = ({ work }: Props) => {
  return (
    <Link
      href={`/works/${work.slug}`}
      className="group block"
    >
      {/* サムネイル */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[#E8EBED]">
        {work.thumbnail ? (
          <Image
            src={work.thumbnail.url}
            alt={work.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            No Image
          </div>
        )}
      </div>

      {/* テキスト */}
      <div className="pt-4">
        <h3 className="text-xl font-semibold">
          {work.title}
        </h3>

        <p className="whitespace-pre-line mt-2 text-sm leading-6 text-[#677078]">
          {work.description}
        </p>
      </div>
    </Link>
  );
};

export default WorkCard;
