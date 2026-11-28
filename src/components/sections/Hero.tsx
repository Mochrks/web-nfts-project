import { motion } from "framer-motion";
import { b, d, mobileContent, s } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";
import Stats from "./Stats";

const Hero = () => {
  const dispatch = useAppDispatch();

  const handleExploreClick = () => {
    const marketSection = document.getElementById("market");
    marketSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex md:flex-row flex-col items-center sm:py-6 py-8 gap-8 md:gap-4"
    >
      {/* Left Hero Visual */}
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className={`flex-1 ${styles.flexCenter} xl:px-0 sm:px-10 px-4 relative z-10`}
      >
        <motion.img
          variants={fadeIn("right", "tween", 0.15, 0.75)}
          src={mobileContent}
          alt="Featured Mochrks NFT mobile marketplace artwork showcase"
          fetchPriority="high"
          className="w-full max-w-[540px] h-auto object-contain relative z-10"
        />
      </motion.div>

      {/* Right Hero Content */}
      <motion.div
        variants={staggerContainer(0.1, 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="flex-1 flex flex-col justify-center items-start relative z-10 sm:px-10 md:px-4 px-6"
      >
        <motion.div variants={textVariant(0.15)} className="w-full">
          <h1 className="font-poppins font-semibold ss:text-[56px] sm:text-[60px] text-[38px] text-white ss:leading-[72px] leading-[48px]">
            Discover, Collect <br className="sm:block hidden" />{" "}
            <span className="text-white">And Sell Numerous Amazing NFTs.</span>
          </h1>
        </motion.div>

        <motion.div variants={textVariant(0.25)} className="w-full max-w-[640px] mt-5">
          <p className={`${styles.paragraph} text-left sm:text-justify`}>
            Welcome to our marketplace for NFTs, a platform that allows you to buy, sell, and
            collect unique and exclusive NFTs. With decentralized blockchain technology, you can
            have full ownership of digital art, music collections, or even rare virtual items.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-8">
            <Button variant="explore" onClick={handleExploreClick}>
              Explore Now
            </Button>
            <Button variant="create" onClick={() => dispatch(openModal({ modal: "create-nft" }))}>
              Create
            </Button>
          </div>

          {/* Live Stats */}
          <div className="mt-10">
            <Stats />
          </div>

          {/* Ecosystem Partner Badges */}
          <div className="flex flex-row items-center justify-start sm:justify-end gap-5 mt-4 opacity-90">
            <img
              src={b}
              alt="Blockchain partner badge"
              loading="lazy"
              decoding="async"
              className="h-8 sm:h-10 w-auto object-contain"
            />
            <img
              src={s}
              alt="Smart contract partner badge"
              loading="lazy"
              decoding="async"
              className="h-8 sm:h-10 w-auto object-contain"
            />
            <img
              src={d}
              alt="Decentralized storage badge"
              loading="lazy"
              decoding="async"
              className="h-7 sm:h-9 w-auto object-contain"
            />
          </div>
        </motion.div>

        {/* Ambient Gradients & Geometric Background Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 w-[70%] h-[70%] rounded-full white__gradient bottom-32 right-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 w-[30%] h-[30%] -left-[4%] rounded-full gradient-02-2"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 w-[30%] h-[30%] -left-[40%] rounded-full gradient-06"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 w-[110%] h-[120%] -left-[120%] ungu__gradient bottom-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 border-l border-gray-300 h-[180%] -left-[16%] opacity-5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 border-l border-gray-300 h-[180%] -right-[6%] opacity-5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 border-l border-gray-300 h-[180%] right-[50%] opacity-5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute z-0 border border-gray-300 w-[75%] h-[60%] rounded-full mt-[90%] -left-[95%] opacity-5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute z-0 border border-gray-300 w-[75%] h-[60%] rounded-full mt-[65%] -left-[120%] opacity-5"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
