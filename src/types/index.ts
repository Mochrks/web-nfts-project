export interface NavLink {
  id: string;
  title: string;
}

export type NftCategory = "trending" | "video" | "virtual";

export type NftFilterCategory = "all" | NftCategory;

export interface BidRecord {
  id: string;
  bidder: string;
  amountEth: number;
  timestamp: string;
}

export interface NftItem {
  id: string;
  tokenId: string;
  title: string;
  creator: string;
  category: NftCategory;
  priceEth: number;
  likes: number;
  image: string;
  description: string;
  bids: BidRecord[];
}

export type WalletProvider = "MetaMask" | "WalletConnect" | "Coinbase";

export interface WalletActivity {
  id: string;
  type: "bid" | "mint" | "connect";
  title: string;
  amountEth?: number;
  timestamp: string;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  provider: WalletProvider | null;
  balanceEth: number;
  activities: WalletActivity[];
}

export interface FeatureItem {
  id: string;
  icon: string;
  title: string;
  content: string;
  actionType: "market" | "auction" | "wallet";
}

export interface StatItem {
  id: string;
  title: string;
  value: string;
}

export interface ClientItem {
  id: string;
  name: string;
  logo: string;
}

export interface FooterLinkItem {
  name: string;
  href?: string;
  infoKey?: string;
  modalAction?: Exclude<ModalType, null>;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export interface SocialMediaItem {
  id: string;
  name: string;
  icon: string;
  link: string;
}

export type ModalType = "wallet" | "nft-detail" | "create-nft" | "app-download" | "info" | null;

export interface ModalContext {
  title?: string;
  subtitle?: string;
  body?: string;
  platform?: "ios" | "android";
}

export interface ToastState {
  id: number;
  message: string;
  variant: "success" | "info" | "error";
}
