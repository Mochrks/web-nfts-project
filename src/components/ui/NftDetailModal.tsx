import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Clock, Gavel, Heart, ShieldCheck, Sparkles, TrendingUp, Wallet } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { placeBid, selectNft, toggleLike } from "../../store/slices/nftSlice";
import { recordActivity } from "../../store/slices/walletSlice";
import { closeModal, openModal, showToast } from "../../store/slices/uiSlice";
import type { NftItem } from "../../types";
import Modal from "./Modal";
import Button from "./Button";

const formatShortAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;
const ETH_USD_RATE = 3200;

interface NftDetailContentProps {
  nft: NftItem;
  isLiked: boolean;
}

const NftDetailContent = ({ nft, isLiked }: NftDetailContentProps) => {
  const dispatch = useAppDispatch();
  const wallet = useAppSelector((state) => state.wallet);
  const [bidAmount, setBidAmount] = useState(() => (nft.priceEth + 0.15).toFixed(2));
  const [error, setError] = useState("");

  const estimatedUsd = Math.round(nft.priceEth * ETH_USD_RATE).toLocaleString();
  const quickIncrements = [0.1, 0.25, 0.5];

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
    <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-8">
      {/* Left Column: Luminous Artwork Stage */}
      <div className="md:col-span-6 flex flex-col gap-4 min-w-0">
        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-br from-[#1b0e2e] via-[#10081c] to-[#08030a] p-5 sm:p-7 flex items-center justify-center min-h-[300px] sm:min-h-[380px]">
          {/* Ambient neon spotlight behind NFT */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-56 h-56 rounded-full bg-gradient-to-tr from-[#C620A6]/35 via-[#a509ff]/25 to-[#00f6ff]/30 blur-[70px]"
          />

          <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-[11px] uppercase tracking-wider font-semibold bg-[#08030A]/80 backdrop-blur-md border border-[#C620A6]/45 text-white">
            {nft.category}
          </span>

          <span className="absolute top-4 right-4 z-10 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium bg-[#08030A]/80 backdrop-blur-md border border-secondary/35 text-secondary">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            ERC-721 Verified
          </span>

          <motion.img
            src={nft.image}
            alt={nft.title}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 w-full max-h-[340px] sm:max-h-[380px] object-contain rounded-xl drop-shadow-[0_24px_38px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* Creator & Likes Bar */}
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/[0.04] border border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#C620A6] to-[#00f6ff] flex items-center justify-center text-xs font-bold text-white shrink-0">
              {nft.creator.replace("@", "").slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-dimWhite">Creator</p>
              <p className="text-sm font-semibold text-white truncate">{nft.creator}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleLike(nft.id))}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold transition-all duration-200 cursor-pointer shrink-0 ${
              isLiked
                ? "bg-[#C620A6]/20 border-[#C620A6]/60 text-[#f9a8eb] shadow-[0_0_16px_rgba(198,32,166,0.3)]"
                : "bg-white/5 border-white/15 text-white hover:border-[#C620A6]/50 hover:bg-[#C620A6]/10"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isLiked ? "fill-[#C620A6] text-[#C620A6]" : "text-white/80"}`}
              aria-hidden="true"
            />
            <span>{nft.likes}</span>
          </button>
        </div>
      </div>

      {/* Right Column: Live Auction, History & Bid Form */}
      <div className="md:col-span-6 flex flex-col justify-between gap-5 min-w-0">
        <div className="space-y-5">
          <p className="text-[15px] text-dimWhite leading-relaxed">{nft.description}</p>

          {/* Highlighted Current Bid Card */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#23103a]/90 via-[#150a26] to-[#0f081a] border border-[#C620A6]/35 p-5 shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-secondary font-semibold">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  Live Auction • Current Bid
                </div>
                <div className="flex items-baseline gap-3 mt-1.5 flex-wrap">
                  <p className="text-3xl sm:text-[34px] font-bold text-gradient leading-none">
                    {nft.priceEth.toFixed(2)} ETH
                  </p>
                  <span className="text-sm text-dimWhite font-medium">≈ ${estimatedUsd} USD</span>
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-[#C620A6]/15 border border-[#C620A6]/35 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5 text-[#f3a6e6]" aria-hidden="true" />
              </div>
            </div>

            <div className="flex items-center gap-4 mt-4 pt-3.5 border-t border-white/10 text-xs text-dimWhite">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                Ends in <strong className="text-white">08h 42m</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-[#f3a6e6]" aria-hidden="true" />
                Royalty <strong className="text-white">5%</strong>
              </span>
            </div>
          </div>

          {/* Bid History */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-dimWhite">
                Bid History ({nft.bids.length})
              </h4>
              <span className="text-[11px] text-secondary">On-chain verified</span>
            </div>

            {nft.bids.length === 0 ? (
              <p className="text-sm text-dimWhite bg-white/[0.04] rounded-2xl p-4 border border-white/10">
                Be the first collector to place a bid on this exclusive drop.
              </p>
            ) : (
              <ul className="space-y-2 max-h-36 overflow-y-auto overflow-x-hidden pr-1">
                {nft.bids.map((bid, idx) => (
                  <li
                    key={bid.id}
                    className={`flex items-center justify-between gap-2 text-xs sm:text-[13px] rounded-xl px-3.5 py-2.5 border ${
                      idx === 0
                        ? "bg-secondary/10 border-secondary/35"
                        : "bg-white/[0.04] border-white/10"
                    }`}
                  >
                    <span className="text-white font-medium truncate">
                      {bid.bidder}
                      {idx === 0 && (
                        <span className="ml-2 px-1.5 py-0.5 rounded bg-secondary/20 text-secondary text-[10px] font-semibold">
                          Top
                        </span>
                      )}
                    </span>
                    <span className="text-dimWhite shrink-0">{bid.timestamp}</span>
                    <span className="font-bold text-secondary shrink-0">
                      {bid.amountEth.toFixed(2)} ETH
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Place Bid Form */}
        <form onSubmit={handlePlaceBid} className="space-y-3 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between gap-2 text-xs">
            <label htmlFor="bid-input" className="font-medium text-dimWhite">
              Your Bid (ETH)
            </label>
            {wallet.isConnected ? (
              <span className="text-secondary font-medium">
                Balance: {wallet.balanceEth.toFixed(2)} ETH
              </span>
            ) : (
              <span className="text-dimWhite">Min {(nft.priceEth + 0.05).toFixed(2)} ETH</span>
            )}
          </div>

          {/* Quick-Bid Increment Chips */}
          <div className="flex flex-wrap gap-2">
            {quickIncrements.map((inc) => {
              const target = (nft.priceEth + inc).toFixed(2);
              return (
                <button
                  key={inc}
                  type="button"
                  onClick={() => {
                    setBidAmount(target);
                    if (error) setError("");
                  }}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.06] hover:bg-[#C620A6]/20 border border-white/15 hover:border-[#C620A6]/60 text-white/90 transition-colors cursor-pointer"
                >
                  +{inc.toFixed(2)} ETH ({target})
                </button>
              );
            })}
          </div>

          <div className="flex flex-col xs:flex-row items-stretch gap-2.5">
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
              className="flex-1 min-w-0 h-12 rounded-xl bg-[#08030A]/85 border border-white/20 px-4 text-sm font-medium text-white placeholder:text-white/40 focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/30"
              placeholder="Enter ETH amount"
              required
            />
            {wallet.isConnected ? (
              <Button
                type="submit"
                variant="gradient"
                className="!h-12 !px-6 !text-sm shrink-0 hover:shadow-[0_0_24px_rgba(198,32,166,0.5)]"
              >
                <Gavel className="w-4 h-4" aria-hidden="true" />
                Place Bid
              </Button>
            ) : (
              <Button
                type="button"
                variant="gradient"
                className="!h-12 !px-6 !text-sm shrink-0 hover:shadow-[0_0_24px_rgba(198,32,166,0.5)]"
                onClick={() => dispatch(openModal({ modal: "wallet" }))}
              >
                <Wallet className="w-4 h-4" aria-hidden="true" />
                Connect Wallet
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
      maxWidthClass="max-w-4xl lg:max-w-5xl"
    >
      <NftDetailContent key={nft.id} nft={nft} isLiked={isLiked} />
    </Modal>
  );
};

export default NftDetailModal;
