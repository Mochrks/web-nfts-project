import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectNft, toggleLike } from "../../store/slices/nftSlice";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";
import NftCard from "../ui/NftCard";

const CreateNFT = () => {
  const dispatch = useAppDispatch();
  const featuredDrops = useAppSelector((state) => state.nft.items.slice(0, 3));
  const likedIds = useAppSelector((state) => state.nft.likedIds);

  const handleSelectDrop = (id: string) => {
    dispatch(selectNft(id));
    dispatch(openModal({ modal: "nft-detail" }));
  };

  return (
    <section
      id="artists"
      className={`${styles.paddingY} ${styles.flexCenter} flex-col relative scroll-mt-24`}
    >
      {/* Ambient Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0 w-[55%] h-[55%] -right-[35%] rounded-full pink__gradient bottom-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0 w-[90%] h-[30%] -left-[4%] rounded-full gradient-01 opacity-45"
      />

      <motion.div
        variants={fadeIn("up", "tween", 0.1, 0.6)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 sm:mb-12 mb-8 relative z-10"
      >
        <div className="lg:max-w-[340px] w-full shrink-0">
          <p className="font-poppins text-sm tracking-[0.2em] uppercase text-secondary font-medium mb-2">
            FEATURED ARTISTS
          </p>
          <h2 className={styles.heading2}>
            Create Your NFT! <br className="sm:block hidden" /> Collection
          </h2>
          <p className={`${styles.paragraph} mt-4`}>
            Showcase your verified artwork alongside top digital creators and launch your own 1/1
            edition in seconds.
          </p>
        </div>

        <div className="w-full grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-5">
          {featuredDrops.map((nft) => (
            <NftCard
              key={nft.id}
              nft={nft}
              isLiked={likedIds.includes(nft.id)}
              onSelect={handleSelectDrop}
              onToggleLike={(id) => dispatch(toggleLike(id))}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        variants={fadeIn("up", "tween", 0.2, 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className={`${styles.flexCenter} relative z-10`}
      >
        <Button variant="gradient" onClick={() => dispatch(openModal({ modal: "create-nft" }))}>
          See More.
        </Button>
      </motion.div>
    </section>
  );
};

export default CreateNFT;
