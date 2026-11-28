import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { initialNfts } from "../../data";
import type { NftCategory, NftFilterCategory, NftItem } from "../../types";

interface NftState {
  items: NftItem[];
  activeCategory: NftFilterCategory;
  showAll: boolean;
  selectedNftId: string | null;
  likedIds: string[];
  mintedCount: number;
  bidsPlacedCount: number;
}

const initialState: NftState = {
  items: initialNfts,
  activeCategory: "all",
  showAll: false,
  selectedNftId: null,
  likedIds: [],
  mintedCount: 0,
  bidsPlacedCount: 0,
};

const nftSlice = createSlice({
  name: "nft",
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<NftFilterCategory>) {
      state.activeCategory = action.payload;
    },
    toggleShowAll(state) {
      state.showAll = !state.showAll;
    },
    selectNft(state, action: PayloadAction<string | null>) {
      state.selectedNftId = action.payload;
    },
    toggleLike(state, action: PayloadAction<string>) {
      const id = action.payload;
      const nft = state.items.find((item) => item.id === id);
      if (!nft) return;

      const alreadyLiked = state.likedIds.includes(id);
      if (alreadyLiked) {
        state.likedIds = state.likedIds.filter((likedId) => likedId !== id);
        nft.likes = Math.max(0, nft.likes - 1);
      } else {
        state.likedIds.push(id);
        nft.likes += 1;
      }
    },
    placeBid(
      state,
      action: PayloadAction<{
        nftId: string;
        bidder: string;
        amountEth: number;
      }>
    ) {
      const { nftId, bidder, amountEth } = action.payload;
      const nft = state.items.find((item) => item.id === nftId);
      if (!nft) return;

      nft.priceEth = Number(amountEth.toFixed(3));
      nft.bids.unshift({
        id: `bid-${Date.now()}`,
        bidder,
        amountEth: Number(amountEth.toFixed(3)),
        timestamp: "Just now",
      });
      state.bidsPlacedCount += 1;
    },
    mintNft(
      state,
      action: PayloadAction<{
        title: string;
        creator: string;
        category: NftCategory;
        priceEth: number;
        image: string;
        description: string;
      }>
    ) {
      const { title, creator, category, priceEth, image, description } = action.payload;
      const tokenNumber = 1000 + Math.floor(Math.random() * 8999);
      const newNft: NftItem = {
        id: `nft-minted-${Date.now()}`,
        tokenId: `#${tokenNumber}`,
        title,
        creator: creator.startsWith("@") ? creator : `@${creator}`,
        category,
        priceEth: Number(priceEth.toFixed(3)),
        likes: 1,
        image,
        description,
        bids: [],
      };
      state.items.unshift(newNft);
      state.likedIds.push(newNft.id);
      state.mintedCount += 1;
      state.activeCategory = "all";
    },
  },
});

export const { setCategory, toggleShowAll, selectNft, toggleLike, placeBid, mintNft } =
  nftSlice.actions;
export default nftSlice.reducer;
