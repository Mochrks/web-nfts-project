import { motion } from "framer-motion";
import { clients } from "../../data";
import styles from "../../styles/style";
import { textVariant, viewportConfig } from "../../utils/motion";

const Clients = () => (
  <motion.section
    id="clients"
    variants={textVariant(0.15)}
    initial="hidden"
    whileInView="show"
    viewport={viewportConfig}
    aria-label="Trusted ecosystem partners"
    className={`${styles.flexCenter} my-6 scroll-mt-24`}
  >
    <div className="w-full grid grid-cols-2 sm:grid-cols-4 items-center justify-items-center gap-8 py-4">
      {clients.map((client) => (
        <div
          key={client.id}
          className={`${styles.flexCenter} opacity-80 hover:opacity-100 transition-opacity`}
        >
          <img
            src={client.logo}
            alt={`${client.name} partner logo`}
            loading="lazy"
            decoding="async"
            className="sm:w-[168px] w-[116px] h-auto object-contain"
          />
        </div>
      ))}
    </div>
  </motion.section>
);

export default Clients;
