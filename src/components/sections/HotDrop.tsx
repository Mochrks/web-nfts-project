import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectNft, setCategory, toggleLike, toggleShowAll } from "../../store/slices/nftSlice";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import type { NftFilterCategory } from "../../types";
import { fadeIn, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";
import NftCard from "../ui/NftCard";

const categoryTabs: { id: NftFilterCategory; label: string }[] = [
  { id: "all", label: "All Drops" },
  { id: "trending", label: "Trending" },
  { id: "video", label: "Video" },
  { id: "virtual", label: "Virtual" },
];

const HotDrop = () => {
  const dispatch = useAppDispatch();
  const { items, activeCategory, showAll, likedIds } = useAppSelector((state) => state.nft);

  const filteredItems =
    activeCategory === "all" ? items : items.filter((nft) => nft.category === activeCategory);

  const visibleItems =
    activeCategory === "all" && !showAll ? filteredItems.slice(0, 5) : filteredItems;

  const canToggleExpand = activeCategory === "all" && filteredItems.length > 5;

  const handleOpenDetail = (id: string) => {
    dispatch(selectNft(id));
    dispatch(openModal({ modal: "nft-detail" }));
  };

  return (
    <motion.section
      id="market"
      initial="hidden"
      variants={fadeIn("up", "tween", 0.1, 0.6)}
      whileInView="show"
      viewport={viewportConfig}
      className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} flex-col bg-discount-gradient rounded-[20px] box-shadow scroll-mt-24`}
    >
      <div className="w-full flex flex-col items-center">
        <p className="font-poppins text-sm tracking-[0.22em] uppercase text-secondary font-medium text-center">
          NFT MARKETPLACE
        </p>
        <h2 className={`${styles.heading2} text-center mt-1`}>Hot Drop</h2>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter NFT drops by category"
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6"
        >
          {categoryTabs.map((tab) => (
            <Button
              key={tab.id}
              role="tab"
              aria-selected={activeCategory === tab.id}
              variant="dark"
              active={activeCategory === tab.id}
              onClick={() => dispatch(setCategory(tab.id))}
              className="!h-11 min-w-[116px] !px-5 !text-sm sm:!text-[15px]"
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* NFT Grid */}
        <div className="w-full grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 mt-8">
          {visibleItems.map((nft) => (
            <NftCard
              key={nft.id}
              nft={nft}
              isLiked={likedIds.includes(nft.id)}
              onSelect={handleOpenDetail}
              onToggleLike={(id) => dispatch(toggleLike(id))}
            />
          ))}
        </div>

        {/* View All / Show Less Toggle */}
        {canToggleExpand && (
          <div className="flex justify-center mt-10">
            <Button variant="dark" onClick={() => dispatch(toggleShowAll())}>
              {showAll ? "Show Less" : `View All (${filteredItems.length})`}
            </Button>
          </div>
        )}
      </div>
    </motion.section>
  );
};

export default HotDrop;
