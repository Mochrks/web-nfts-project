import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { WalletActivity, WalletProvider, WalletState } from "../../types";

const PROVIDER_ADDRESSES: Record<WalletProvider, string> = {
  MetaMask: "0x71C4a8F29bE341D8e61A52C09B12f74E9A4B",
  WalletConnect: "0x49B8d1C73fA620E4c82D11F90E35a28C6E12",
  Coinbase: "0x92E1f5B40cD813A7b44F67C21A90d53F8B7C",
};

const initialState: WalletState = {
  isConnected: false,
  address: null,
  provider: null,
  balanceEth: 14.85,
  activities: [],
};

const walletSlice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    connectWallet(state, action: PayloadAction<WalletProvider>) {
      const provider = action.payload;
      state.isConnected = true;
      state.provider = provider;
      state.address = PROVIDER_ADDRESSES[provider];
      state.activities.unshift({
        id: `act-${Date.now()}`,
        type: "connect",
        title: `Connected via ${provider}`,
        timestamp: "Just now",
      });
    },
    disconnectWallet(state) {
      state.isConnected = false;
      state.provider = null;
      state.address = null;
    },
    recordActivity(
      state,
      action: PayloadAction<{
        type: WalletActivity["type"];
        title: string;
        amountEth?: number;
      }>
    ) {
      const { type, title, amountEth } = action.payload;
      if (typeof amountEth === "number" && amountEth > 0) {
        state.balanceEth = Math.max(0, Number((state.balanceEth - amountEth).toFixed(3)));
      }
      state.activities.unshift({
        id: `act-${Date.now()}`,
        type,
        title,
        amountEth,
        timestamp: "Just now",
      });
    },
  },
});

export const { connectWallet, disconnectWallet, recordActivity } = walletSlice.actions;
export default walletSlice.reducer;
