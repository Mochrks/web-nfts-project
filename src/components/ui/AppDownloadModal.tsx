import { CheckCircle2, Smartphone } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { closeModal, showToast } from "../../store/slices/uiSlice";
import Modal from "./Modal";
import Button from "./Button";

const AppDownloadModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.activeModal === "app-download");
  const platform = useAppSelector((state) => state.ui.modalContext?.platform ?? "ios");

  const storeName = platform === "android" ? "Google Play" : "App Store";

  const handleInstall = () => {
    dispatch(
      showToast({
        message: `Mochrks NFT Mobile (${storeName}) download link sent!`,
        variant: "success",
      })
    );
    dispatch(closeModal());
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => dispatch(closeModal())}
      title={`Mochrks Mobile for ${platform === "android" ? "Android" : "iOS"}`}
      subtitle={`Manage billing, invoices, and live NFT bids directly on ${storeName}.`}
    >
      <div className="space-y-5">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#C620A6]/20 border border-[#C620A6]/40 flex items-center justify-center text-[#f3a6e6] shrink-0">
            <Smartphone className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <p className="font-semibold text-white">Mochrks Wallet &amp; Billing App v2.4</p>
            <p className="text-xs text-dimWhite mt-0.5">
              Real-time auction alerts, instant gas tracking, and automated creator invoices.
            </p>
          </div>
        </div>

        <ul className="space-y-2.5 text-sm text-dimWhite">
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            Biometric signing for MetaMask &amp; WalletConnect sessions
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            Exportable ETH &amp; USD billing statements for every drop
          </li>
          <li className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            Push notifications whenever your NFT receives a higher bid
          </li>
        </ul>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            variant="dark"
            onClick={() => dispatch(closeModal())}
            className="!h-11 !px-5 !text-sm min-w-[124px]"
          >
            Close
          </Button>
          <Button
            variant="gradient"
            onClick={handleInstall}
            className="!h-11 !px-5 !text-sm min-w-[152px]"
          >
            Get on {storeName}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default AppDownloadModal;
