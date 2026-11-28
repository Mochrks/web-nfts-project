import styles from "../styles/style";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import HotDrop from "../components/sections/HotDrop";
import Description from "../components/sections/Description";
import Billing from "../components/sections/Billing";
import Subscribe from "../components/sections/Subscribe";
import CreateNFT from "../components/sections/CreateNFT";
import Clients from "../components/sections/Clients";
import Join from "../components/sections/Join";
import WalletModal from "../components/ui/WalletModal";
import NftDetailModal from "../components/ui/NftDetailModal";
import CreateNftModal from "../components/ui/CreateNftModal";
import AppDownloadModal from "../components/ui/AppDownloadModal";
import InfoModal from "../components/ui/InfoModal";
import Toast from "../components/ui/Toast";

const HomePage = () => (
  <div className="bg-primary w-full min-h-screen overflow-x-clip">
    <header className={`relative z-50 ${styles.paddingX} ${styles.flexCenter}`}>
      <div className={styles.boxWidth}>
        <Navbar />
      </div>
    </header>

    <main>
      <div className={`bg-primary ${styles.flexStart}`}>
        <div className={styles.boxWidth}>
          <Hero />
        </div>
      </div>

      <div className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}>
        <div className={styles.boxWidth}>
          <HotDrop />
          <Description />
          <Billing />
          <Subscribe />
          <CreateNFT />
          <Clients />
          <Join />
        </div>
      </div>
    </main>

    <Footer />

    {/* Interactive Modals & Notifications */}
    <WalletModal />
    <NftDetailModal />
    <CreateNftModal />
    <AppDownloadModal />
    <InfoModal />
    <Toast />
  </div>
);

export default HomePage;
