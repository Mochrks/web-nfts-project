import { favicon } from "../../assets";
import { footerInfoMap, footerLinks, socialMedia } from "../../data";
import { useAppDispatch } from "../../store/hooks";
import { openModal } from "../../store/slices/uiSlice";
import styles from "../../styles/style";
import type { FooterLinkItem } from "../../types";

const Footer = () => {
  const dispatch = useAppDispatch();

  const handleLinkAction = (item: FooterLinkItem) => {
    if (item.modalAction) {
      dispatch(openModal({ modal: item.modalAction }));
      return;
    }

    if (item.infoKey && footerInfoMap[item.infoKey]) {
      dispatch(openModal({ modal: "info", context: footerInfoMap[item.infoKey] }));
    }
  };

  return (
    <footer className={`bg-black ${styles.paddingX} ${styles.flexCenter} mt-16`}>
      <div className={`${styles.boxWidth} ${styles.flexCenter} ${styles.paddingY} flex-col`}>
        <div className={`${styles.flexStart} md:flex-row flex-col mb-10 w-full gap-10`}>
          <div className="flex-1 flex flex-col justify-start max-w-[340px]">
            <a href="#home" className="inline-flex items-center gap-3 group w-fit">
              <img
                src={favicon}
                alt="Mochrks NFT logo"
                loading="lazy"
                decoding="async"
                className="w-12 h-12 object-contain rounded-xl shrink-0"
              />
              <span className="font-poppins font-semibold text-xl text-white group-hover:text-p1nk transition-colors">
                Mochrks NFT
              </span>
            </a>

            <p className={`${styles.paragraph} mt-4 text-left max-w-[320px]`}>
              Discover the world of unique digital assets. Own a piece of the digital future and
              join the revolution of decentralized ownership.
            </p>
          </div>

          <div className="flex-[1.4] w-full flex flex-row justify-between flex-wrap gap-8">
            {footerLinks.map((column) => (
              <div key={column.title} className="flex flex-col min-w-[140px]">
                <h4 className="font-poppins font-medium text-[18px] leading-[27px] text-white">
                  {column.title}
                </h4>
                <ul className="list-none mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      {link.href ? (
                        <a
                          href={link.href}
                          className="font-poppins font-normal text-[15px] leading-[24px] text-dimWhite hover:text-secondary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] rounded"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleLinkAction(link)}
                          className="font-poppins font-normal text-[15px] leading-[24px] text-dimWhite hover:text-secondary transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] rounded"
                        >
                          {link.name}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full flex justify-between items-center md:flex-row flex-col gap-4 pt-6 border-t border-[#3F3E45]">
          <p className="font-poppins font-normal text-center text-[15px] sm:text-[16px] leading-[26px] text-dimWhite">
            Copyright © 2026 Mochrks. All Rights Reserved.
          </p>

          <div className="flex flex-row items-center gap-6">
            {socialMedia.map((social) => (
              <a
                key={social.id}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Mochrks on ${social.name}`}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6]"
              >
                <img
                  src={social.icon}
                  alt={social.name}
                  loading="lazy"
                  decoding="async"
                  className="w-[21px] h-[21px] object-contain"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
