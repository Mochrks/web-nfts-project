import { useState, type FormEvent } from "react";
import { Gavel, Heart, Sparkles } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { placeBid, selectNft, toggleLike } from "../../store/slices/nftSlice";
import { recordActivity } from "../../store/slices/walletSlice";
import { closeModal, openModal, showToast } from "../../store/slices/uiSlice";
import type { NftItem } from "../../types";
import Modal from "./Modal";
import Button from "./Button";

const formatShortAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;

interface NftDetailContentProps {
  nft: NftItem;
  isLiked: boolean;
}

const NftDetailContent = ({ nft, isLiked }: NftDetailContentProps) => {
  const dispatch = useAppDispatch();
  const wallet = useAppSelector((state) => state.wallet);
  const [bidAmount, setBidAmount] = useState(() => (nft.priceEth + 0.15).toFixed(2));
  const [error, setError] = useState("");

  const handlePlaceBid = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!wallet.isConnected || !wallet.address) {
      dispatch(openModal({ modal: "wallet" }));
      dispatch(showToast({ message: "Connect your wallet to place a bid", variant: "info" }));
      return;
    }

    const numericBid = Number.parseFloat(bidAmount);
    if (Number.isNaN(numericBid) || numericBid <= nft.priceEth) {
      setError(`Bid must be higher than current price (${nft.priceEth.toFixed(2)} ETH).`);
      return;
    }

    if (numericBid > wallet.balanceEth) {
      setError(`Insufficient balance. You have ${wallet.balanceEth.toFixed(3)} ETH available.`);
      return;
    }

    dispatch(
      placeBid({
        nftId: nft.id,
        bidder: formatShortAddress(wallet.address),
        amountEth: numericBid,
      })
    );
    dispatch(
      recordActivity({
        type: "bid",
        title: `Bid on ${nft.title} (${nft.tokenId})`,
        amountEth: numericBid,
      })
    );
    dispatch(
      showToast({
        message: `Bid of ${numericBid.toFixed(2)} ETH placed on ${nft.title}!`,
        variant: "success",
      })
    );
    setBidAmount((numericBid + 0.15).toFixed(2));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="space-y-3">
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0E0915] aspect-square">
          <img src={nft.image} alt={nft.title} className="w-full h-full object-cover" />
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs uppercase font-medium bg-[#08030A]/80 border border-white/15 text-white">
            {nft.category}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/10 px-4 py-2.5">
          <span className="text-xs text-dimWhite">Community Likes</span>
          <button
            type="button"
            onClick={() => dispatch(toggleLike(nft.id))}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#f3a6e6] transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${isLiked ? "fill-[#C620A6] text-[#C620A6]" : "text-white/80"}`}
              aria-hidden="true"
            />
            {nft.likes}
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <p className="text-sm text-dimWhite leading-relaxed">{nft.description}</p>

          <div className="rounded-xl bg-white/5 border border-white/10 p-4 flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider text-dimWhite">Current Bid</span>
              <p className="text-2xl font-semibold text-gradient mt-0.5">
                {nft.priceEth.toFixed(2)} ETH
              </p>
            </div>
            <Sparkles className="w-6 h-6 text-[#C75AF6]" aria-hidden="true" />
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-wider text-dimWhite mb-2">
              Bid History ({nft.bids.length})
            </h4>
            {nft.bids.length === 0 ? (
              <p className="text-xs text-dimWhite bg-white/5 rounded-xl p-3 border border-white/10">
                Be the first collector to place a bid on this drop.
              </p>
            ) : (
              <ul className="space-y-2 max-h-32 overflow-y-auto pr-1">
                {nft.bids.map((bid) => (
                  <li
                    key={bid.id}
                    className="flex items-center justify-between text-xs rounded-xl bg-white/5 border border-white/10 px-3 py-2"
                  >
                    <span className="text-white font-medium">{bid.bidder}</span>
                    <span className="text-dimWhite">{bid.timestamp}</span>
                    <span className="font-semibold text-secondary">
                      {bid.amountEth.toFixed(2)} ETH
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <form onSubmit={handlePlaceBid} className="space-y-3 pt-2 border-t border-white/10">
          <label htmlFor="bid-input" className="block text-xs font-medium text-dimWhite">
            Your Bid (ETH)
            {wallet.isConnected && (
              <span className="float-right text-secondary">
                Balance: {wallet.balanceEth.toFixed(2)} ETH
              </span>
            )}
          </label>

          <div className="flex gap-2">
            <input
              id="bid-input"
              type="number"
              step="0.05"
              min={(nft.priceEth + 0.05).toFixed(2)}
              value={bidAmount}
              onChange={(e) => {
                setBidAmount(e.target.value);
                if (error) setError("");
              }}
              className="flex-1 rounded-[10px] bg-[#08030A]/80 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C620A6]"
              placeholder="Enter ETH amount"
              required
            />
            {wallet.isConnected ? (
              <Button type="submit" variant="gradient" className="!py-2.5 !px-5 !text-sm gap-2">
                <Gavel className="w-4 h-4" aria-hidden="true" />
                Place Bid
              </Button>
            ) : (
              <Button
                type="button"
                variant="wallet"
                className="!py-2.5 !px-4"
                onClick={() => dispatch(openModal({ modal: "wallet" }))}
              >
                Connect
              </Button>
            )}
          </div>

          {error && <p className="text-xs text-rose-400">{error}</p>}
        </form>
      </div>
    </div>
  );
};

const NftDetailModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.activeModal === "nft-detail");
  const selectedId = useAppSelector((state) => state.nft.selectedNftId);
  const nft = useAppSelector((state) => state.nft.items.find((item) => item.id === selectedId));
  const isLiked = useAppSelector((state) =>
    selectedId ? state.nft.likedIds.includes(selectedId) : false
  );

  const handleClose = () => {
    dispatch(closeModal());
    dispatch(selectNft(null));
  };

  if (!nft) {
    return null;
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={nft.title}
      subtitle={`${nft.tokenId} • Created by ${nft.creator}`}
      maxWidthClass="max-w-2xl"
    >
      <NftDetailContent key={nft.id} nft={nft} isLiked={isLiked} />
    </Modal>
  );
};

export default NftDetailModal;
