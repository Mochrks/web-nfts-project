import { useState, type FormEvent } from "react";
import { Sparkles } from "lucide-react";
import { artworkPresets } from "../../data";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { mintNft } from "../../store/slices/nftSlice";
import { connectWallet, recordActivity } from "../../store/slices/walletSlice";
import { closeModal, showToast } from "../../store/slices/uiSlice";
import type { NftCategory } from "../../types";
import Modal from "./Modal";
import Button from "./Button";

const MINT_FEE_ETH = 0.05;

const CreateNftModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.activeModal === "create-nft");
  const wallet = useAppSelector((state) => state.wallet);

  const [title, setTitle] = useState("");
  const [creator, setCreator] = useState("@mochrks_creator");
  const [category, setCategory] = useState<NftCategory>("trending");
  const [priceEth, setPriceEth] = useState("1.50");
  const [description, setDescription] = useState("");
  const [selectedPresetId, setSelectedPresetId] = useState(artworkPresets[0].id);
  const [error, setError] = useState("");

  const selectedPreset =
    artworkPresets.find((preset) => preset.id === selectedPresetId) ?? artworkPresets[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const trimmedTitle = title.trim();
    const numericPrice = Number.parseFloat(priceEth);

    if (trimmedTitle.length < 3) {
      setError("Please enter an NFT title of at least 3 characters.");
      return;
    }

    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setError("Please enter a valid starting price greater than 0 ETH.");
      return;
    }

    if (!wallet.isConnected) {
      dispatch(connectWallet("MetaMask"));
    }

    dispatch(
      mintNft({
        title: trimmedTitle,
        creator: creator.trim() || "@mochrks",
        category,
        priceEth: numericPrice,
        image: selectedPreset.image,
        description:
          description.trim() ||
          "Exclusive 1/1 collectible freshly minted directly on Mochrks NFT Marketplace.",
      })
    );

    dispatch(
      recordActivity({
        type: "mint",
        title: `Minted "${trimmedTitle}"`,
        amountEth: MINT_FEE_ETH,
      })
    );

    dispatch(
      showToast({
        message: `Minted "${trimmedTitle}" to the live Hot Drop grid!`,
        variant: "success",
      })
    );

    setTitle("");
    setDescription("");
    setPriceEth("1.50");
    dispatch(closeModal());

    const marketSection = document.getElementById("market");
    marketSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => dispatch(closeModal())}
      title="Create & Mint NFT"
      subtitle="Publish a new collectible directly to the live marketplace grid."
      maxWidthClass="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="nft-title" className="block text-xs font-medium text-dimWhite mb-1.5">
              NFT Title *
            </label>
            <input
              id="nft-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Celestial Ronin"
              className="w-full rounded-[10px] bg-[#08030A]/80 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C620A6]"
              required
            />
          </div>

          <div>
            <label htmlFor="nft-creator" className="block text-xs font-medium text-dimWhite mb-1.5">
              Creator Handle
            </label>
            <input
              id="nft-creator"
              type="text"
              value={creator}
              onChange={(e) => setCreator(e.target.value)}
              placeholder="@artist"
              className="w-full rounded-[10px] bg-[#08030A]/80 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C620A6]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="nft-category"
              className="block text-xs font-medium text-dimWhite mb-1.5"
            >
              Category
            </label>
            <select
              id="nft-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as NftCategory)}
              className="w-full rounded-[10px] bg-[#08030A] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C620A6]"
            >
              <option value="trending">Trending</option>
              <option value="video">Video</option>
              <option value="virtual">Virtual</option>
            </select>
          </div>

          <div>
            <label htmlFor="nft-price" className="block text-xs font-medium text-dimWhite mb-1.5">
              Starting Price (ETH) *
            </label>
            <input
              id="nft-price"
              type="number"
              step="0.05"
              min="0.05"
              value={priceEth}
              onChange={(e) => setPriceEth(e.target.value)}
              className="w-full rounded-[10px] bg-[#08030A]/80 border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#C620A6]"
              required
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="nft-description"
            className="block text-xs font-medium text-dimWhite mb-1.5"
          >
            Description
          </label>
          <textarea
            id="nft-description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the story, rarity, or utility behind your artwork..."
            className="w-full rounded-[10px] bg-[#08030A]/80 border border-white/15 px-3.5 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#C620A6] resize-none"
          />
        </div>

        <div>
          <span className="block text-xs font-medium text-dimWhite mb-2">
            Select Artwork Preset
          </span>
          <div className="grid grid-cols-5 gap-2">
            {artworkPresets.map((preset) => {
              const isSelected = preset.id === selectedPresetId;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSelectedPresetId(preset.id)}
                  aria-label={`Select ${preset.label} artwork`}
                  aria-pressed={isSelected}
                  className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#C620A6] ring-2 ring-[#C620A6]/40 scale-[1.03]"
                      : "border-white/10 hover:border-white/40 opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={preset.image}
                    alt={preset.label}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {error && <p className="text-xs text-rose-400">{error}</p>}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/10">
          <p className="text-xs text-dimWhite">
            Gas fee: <span className="text-white font-medium">{MINT_FEE_ETH} ETH</span>{" "}
            {!wallet.isConnected && "(auto-connects demo wallet)"}
          </p>

          <div className="flex items-center gap-3 justify-end">
            <Button
              variant="dark"
              onClick={() => dispatch(closeModal())}
              className="!h-11 !px-5 !text-sm min-w-[124px]"
            >
              Cancel
            </Button>
            <Button type="submit" variant="gradient" className="!h-11 !px-5 !text-sm min-w-[124px]">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              Mint NFT
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
};

export default CreateNftModal;
