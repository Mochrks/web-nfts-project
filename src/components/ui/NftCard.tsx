import type { MouseEvent } from "react";
import { Heart } from "lucide-react";
import type { NftItem } from "../../types";

interface NftCardProps {
  nft: NftItem;
  isLiked: boolean;
  onSelect: (id: string) => void;
  onToggleLike: (id: string) => void;
}

const categoryLabels: Record<NftItem["category"], string> = {
  trending: "Trending",
  video: "Video",
  virtual: "Virtual",
};

const NftCard = ({ nft, isLiked, onSelect, onToggleLike }: NftCardProps) => {
  const handleLikeClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onToggleLike(nft.id);
  };

  return (
    <article
      onClick={() => onSelect(nft.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(nft.id);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View details and place bid for ${nft.title}`}
      className="group relative flex flex-col rounded-[16px] bg-[#140E1D]/90 border border-white/10 hover:border-[#C620A6]/70 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_14px_32px_rgba(198,32,166,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6]"
    >
      <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#0E0915]">
        <img
          src={nft.image}
          alt={nft.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide uppercase bg-[#08030A]/80 backdrop-blur-md text-white border border-white/15">
          {categoryLabels[nft.category]}
        </span>

        <button
          type="button"
          onClick={handleLikeClick}
          aria-label={isLiked ? `Unlike ${nft.title}` : `Like ${nft.title}`}
          aria-pressed={isLiked}
          className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#08030A]/80 backdrop-blur-md text-white border border-white/15 hover:border-[#C620A6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6]"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors ${
              isLiked ? "fill-[#C620A6] text-[#C620A6]" : "text-white/80"
            }`}
            aria-hidden="true"
          />
          <span>{nft.likes}</span>
        </button>
      </div>

      <div className="flex flex-col gap-1 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-poppins font-semibold text-[15px] text-white truncate">
            {nft.title}
          </h3>
          <span className="text-[11px] text-dimWhite shrink-0">{nft.tokenId}</span>
        </div>

        <p className="text-[12px] text-dimWhite truncate">{nft.creator}</p>

        <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between">
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-dimWhite">
              Current Bid
            </span>
            <span className="font-poppins font-semibold text-[14px] text-gradient">
              {nft.priceEth.toFixed(2)} ETH
            </span>
          </div>

          <span className="text-[11px] font-medium px-2.5 py-1 rounded-[8px] bg-[#C620A6]/20 text-[#f3a6e6] group-hover:bg-[#C620A6] group-hover:text-white transition-colors">
            Bid
          </span>
        </div>
      </div>
    </article>
  );
};

export default NftCard;
