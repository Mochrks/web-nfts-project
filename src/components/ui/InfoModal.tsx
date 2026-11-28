import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { closeModal } from "../../store/slices/uiSlice";
import Modal from "./Modal";
import Button from "./Button";

const InfoModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.activeModal === "info");
  const context = useAppSelector((state) => state.ui.modalContext);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => dispatch(closeModal())}
      title={context?.title ?? "Mochrks NFT"}
      subtitle={context?.subtitle}
    >
      <div className="space-y-5">
        <p className="text-sm text-dimWhite leading-relaxed whitespace-pre-line">
          {context?.body ??
            "Explore decentralized digital collectibles with verifiable provenance on Mochrks NFT Marketplace."}
        </p>
        <div className="flex justify-end">
          <Button
            variant="gradient"
            onClick={() => dispatch(closeModal())}
            className="!py-2.5 !px-5 !text-sm"
          >
            Got It
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default InfoModal;
