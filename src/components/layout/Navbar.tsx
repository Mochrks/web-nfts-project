import { useEffect } from "react";
import { motion } from "framer-motion";
import { close, menu } from "../../assets";
import { navLinks } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  closeMobileMenu,
  openModal,
  setActiveSection,
  toggleMobileMenu,
} from "../../store/slices/uiSlice";
import { navVariants } from "../../utils/motion";
import Button from "../ui/Button";

const formatShortAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;

const Navbar = () => {
  const dispatch = useAppDispatch();
  const activeSection = useAppSelector((state) => state.ui.activeSection);
  const isMobileMenuOpen = useAppSelector((state) => state.ui.isMobileMenuOpen);
  const wallet = useAppSelector((state) => state.wallet);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        dispatch(closeMobileMenu());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen, dispatch]);

  const handleNavClick = (id: string) => {
    dispatch(setActiveSection(id));
    dispatch(closeMobileMenu());
  };

  return (
    <motion.nav
      variants={navVariants}
      initial="hidden"
      animate="show"
      aria-label="Primary Navigation"
      className="relative z-50 w-full flex py-5 sm:py-6 justify-between items-center"
    >
      <a
        href="#home"
        onClick={() => handleNavClick("home")}
        className="font-poppins font-semibold text-[22px] text-white tracking-tight hover:text-p1nk transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] rounded-md"
      >
        Mochrks
      </a>

      {/* Desktop menu */}
      <ul className="list-none sm:flex hidden justify-center items-center flex-1 gap-8 md:gap-10">
        {navLinks.map((nav) => {
          const isActive = activeSection === nav.id;
          return (
            <li key={nav.id}>
              <a
                href={`#${nav.id}`}
                onClick={() => handleNavClick(nav.id)}
                className={`font-poppins text-[15px] md:text-[16px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6] rounded-md px-1 py-0.5 ${
                  isActive ? "text-white font-medium" : "text-dimWhite font-normal hover:text-white"
                }`}
              >
                {nav.title}
              </a>
            </li>
          );
        })}
      </ul>

      {/* Wallet CTA + Mobile Menu Toggle */}
      <div className="flex items-center gap-3">
        <Button
          variant="wallet"
          connected={wallet.isConnected}
          onClick={() => dispatch(openModal({ modal: "wallet" }))}
        >
          {wallet.isConnected && wallet.address ? formatShortAddress(wallet.address) : "Wallet"}
        </Button>

        <div className="sm:hidden flex items-center">
          <button
            type="button"
            onClick={() => dispatch(toggleMobileMenu())}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            className="p-1.5 rounded-lg text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6]"
          >
            <img
              src={isMobileMenuOpen ? close : menu}
              alt=""
              aria-hidden="true"
              className="w-[24px] h-[24px] object-contain"
            />
          </button>

          {isMobileMenuOpen && (
            <div
              id="mobile-nav-menu"
              className="p-6 glassmorphism absolute top-20 right-0 min-w-[200px] rounded-2xl sidebar z-50 border border-white/15 shadow-2xl"
            >
              <ul className="list-none flex flex-col gap-4">
                {navLinks.map((nav) => {
                  const isActive = activeSection === nav.id;
                  return (
                    <li key={nav.id}>
                      <a
                        href={`#${nav.id}`}
                        onClick={() => handleNavClick(nav.id)}
                        className={`block font-poppins text-[17px] transition-colors ${
                          isActive
                            ? "text-white font-semibold"
                            : "text-dimWhite font-normal hover:text-white"
                        }`}
                      >
                        {nav.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
