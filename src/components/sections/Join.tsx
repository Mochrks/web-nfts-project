import { motion } from "framer-motion";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import { textVariant, viewportConfig } from "../../utils/motion";
import Button from "../ui/Button";

const Join = () => {
  const dispatch = useAppDispatch();
  const isConnected = useAppSelector((state) => state.wallet.isConnected);

  return (
    <motion.section
      id="community"
      variants={textVariant(0.15)}
      initial="hidden"
      whileInView="show"
      viewport={viewportConfig}
      className={`${styles.flexCenter} ${styles.marginY} ${styles.padding} sm:flex-row flex-col bg-black-gradient-2 rounded-[20px] box-shadow gap-6 scroll-mt-24`}
    >
      <div className="flex-1 flex flex-col">
        <h2 className={styles.heading2}>Let&apos;s try and join community now!</h2>
        <p className={`${styles.paragraph} max-w-[520px] mt-4`}>
          Secure your digital assets with blockchain technology and innovate your digital portfolio
          with exclusive NFTs.
        </p>
      </div>

      <div className={`${styles.flexCenter} sm:ml-6 shrink-0`}>
        <Button
          variant="gradient"
          onClick={() => dispatch(openModal({ modal: isConnected ? "create-nft" : "wallet" }))}
        >
          Get Started
        </Button>
      </div>
    </motion.section>
  );
};

export default Join;
