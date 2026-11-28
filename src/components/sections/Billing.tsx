import { motion } from "framer-motion";
import { apple, google, shape } from "../../assets";
import { useAppDispatch } from "../../store/hooks";
import { openModal } from "../../store/slices/uiSlice";
import styles, { layout } from "../../styles/style";
import { fadeIn, staggerContainer, textVariant, viewportConfig } from "../../utils/motion";

const Billing = () => {
  const dispatch = useAppDispatch();

  return (
    <motion.section
      id="activity"
      variants={staggerContainer(0.1, 0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className={`${layout.sectionReverse} items-center relative scroll-mt-24`}
    >
      <div className={layout.sectionImgReverse}>
        <motion.img
          variants={fadeIn("right", "tween", 0.15, 0.7)}
          src={shape}
          alt="Mochrks NFT billing and invoicing dashboard visual"
          loading="lazy"
          decoding="async"
          className="w-full max-w-[500px] h-auto object-contain relative z-10"
        />

        {/* Ambient Gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 -left-1/3 top-0 w-[50%] h-[50%] rounded-full white__gradient"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 w-[50%] h-[50%] -left-1/3 bottom-0 rounded-full pink__gradient"
        />
      </div>

      <motion.div variants={textVariant(0.2)} className={`${layout.sectionInfo} relative z-10`}>
        <h2 className={styles.heading2}>
          Easily control your <br className="sm:block hidden" /> billing &amp; invoicing
        </h2>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
          Track live auction payouts, royalty splits, and crypto invoices effortlessly using our
          mobile tools built for NFT creators and collectors.
        </p>

        <div className="flex flex-row flex-wrap items-center gap-4 sm:mt-10 mt-6">
          <button
            type="button"
            onClick={() =>
              dispatch(openModal({ modal: "app-download", context: { platform: "ios" } }))
            }
            aria-label="Download Mochrks app on the Apple App Store"
            className="rounded-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6]"
          >
            <img
              src={apple}
              alt="Download on the App Store"
              loading="lazy"
              decoding="async"
              className="w-[128.86px] h-[42.05px] object-contain"
            />
          </button>

          <button
            type="button"
            onClick={() =>
              dispatch(openModal({ modal: "app-download", context: { platform: "android" } }))
            }
            aria-label="Get Mochrks app on Google Play"
            className="rounded-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6]"
          >
            <img
              src={google}
              alt="Get it on Google Play"
              loading="lazy"
              decoding="async"
              className="w-[144.17px] h-[43.08px] object-contain"
            />
          </button>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Billing;
