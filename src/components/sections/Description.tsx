import { motion } from "framer-motion";
import { features } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { selectNft } from "../../store/slices/nftSlice";
import { openModal } from "../../store/slices/uiSlice";
import styles, { layout } from "../../styles/style";
import type { FeatureItem } from "../../types";
import { fadeIn, staggerContainer, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";

interface FeatureCardProps {
  feature: FeatureItem;
  isLast: boolean;
  onAction: (actionType: FeatureItem["actionType"]) => void;
}

const FeatureCard = ({ feature, isLast, onAction }: FeatureCardProps) => (
  <motion.button
    type="button"
    onClick={() => onAction(feature.actionType)}
    variants={fadeIn("up", "tween", 0.15, 0.5)}
    className={`w-full text-left flex flex-row items-start p-5 sm:p-6 rounded-[20px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] ${
      !isLast ? "mb-5" : "mb-0"
    } feature-card`}
  >
    <div
      className={`w-[58px] h-[58px] sm:w-[64px] sm:h-[64px] rounded-full shrink-0 ${styles.flexCenter} bg-dimBlue`}
    >
      <img
        src={feature.icon}
        alt={`${feature.title} icon`}
        loading="lazy"
        decoding="async"
        className="w-[50%] h-[50%] object-contain"
      />
    </div>

    <div className="flex-1 flex flex-col ml-4">
      <h3 className="font-poppins font-semibold text-white text-[18px] leading-[24px] mb-1.5">
        {feature.title}
      </h3>
      <p className="font-poppins font-normal text-dimWhite text-[15px] leading-[24px]">
        {feature.content}
      </p>
    </div>
  </motion.button>
);

const Description = () => {
  const dispatch = useAppDispatch();
  const isWalletConnected = useAppSelector((state) => state.wallet.isConnected);
  const firstNftId = useAppSelector((state) => state.nft.items[0]?.id ?? null);

  const handleFeatureAction = (actionType: FeatureItem["actionType"]) => {
    if (actionType === "market") {
      document.getElementById("market")?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    if (actionType === "auction" && firstNftId) {
      dispatch(selectNft(firstNftId));
      dispatch(openModal({ modal: "nft-detail" }));
      return;
    }

    dispatch(openModal({ modal: "wallet" }));
  };

  const handleGetStarted = () => {
    dispatch(openModal({ modal: isWalletConnected ? "create-nft" : "wallet" }));
  };

  return (
    <section id="features" className={`${layout.section} relative scroll-mt-24`}>
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className={`${layout.sectionInfo} relative z-10`}
      >
        <motion.h2 variants={fadeIn("right", "tween", 0.1, 0.6)} className={styles.heading2}>
          Join our community <br className="sm:block hidden" /> made by the best artists and
          creators.
        </motion.h2>

        <motion.p
          variants={fadeIn("up", "tween", 0.2, 0.6)}
          className={`${styles.paragraph} max-w-[490px] mt-5 text-left sm:text-justify`}
        >
          Don&apos;t miss the opportunity to own rare and exclusive NFTs, and connect with a
          community of creatives who are equally passionate about exploring this new technology.
          Join us today and start discovering the world of NFTs!
        </motion.p>

        <div className="mt-8">
          <Button variant="gradient" onClick={handleGetStarted}>
            Get Started
          </Button>
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer(0.12, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className={`${layout.sectionImg} flex-col relative z-10`}
      >
        {features.map((feature, index) => (
          <FeatureCard
            key={feature.id}
            feature={feature}
            isLast={index === features.length - 1}
            onAction={handleFeatureAction}
          />
        ))}
      </motion.div>

      {/* Ambient Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute z-0 w-[26%] h-[36%] left-[64%] top-[20%] rounded-full gradient-01 opacity-60"
      />
    </section>
  );
};

export default Description;
