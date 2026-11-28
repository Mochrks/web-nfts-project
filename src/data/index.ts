import {
  airbnb,
  binance,
  coinbase,
  dropbox,
  facebook,
  instagram,
  linkedin,
  nft1,
  nft2,
  nft3,
  nft4,
  nft5,
  nft6,
  nft7,
  nft8,
  nft9,
  nft10,
  send,
  shield,
  star,
} from "../assets";
import type {
  ClientItem,
  FeatureItem,
  FooterColumn,
  ModalContext,
  NavLink,
  NftItem,
  SocialMediaItem,
} from "../types";

export const navLinks: NavLink[] = [
  { id: "market", title: "Market" },
  { id: "artists", title: "Artists" },
  { id: "activity", title: "Activity" },
  { id: "features", title: "Features" },
  { id: "community", title: "Community" },
];

export const artworkPresets = [
  { id: "preset-1", label: "Cyber Genesis", image: nft1 },
  { id: "preset-2", label: "Neon Samurai", image: nft2 },
  { id: "preset-3", label: "Prism Oracle", image: nft3 },
  { id: "preset-4", label: "Astral Flux", image: nft4 },
  { id: "preset-5", label: "Vortex Pulse", image: nft5 },
  { id: "preset-6", label: "Hologram Drift", image: nft6 },
  { id: "preset-7", label: "Obsidian Realm", image: nft7 },
  { id: "preset-8", label: "Solaris Echo", image: nft8 },
  { id: "preset-9", label: "Quantum Muse", image: nft9 },
  { id: "preset-10", label: "Meta Horizon", image: nft10 },
];

export const initialNfts: NftItem[] = [
  {
    id: "nft-1",
    tokenId: "#8421",
    title: "Cyber Genesis",
    creator: "@kairo.eth",
    category: "trending",
    priceEth: 2.45,
    likes: 184,
    image: nft1,
    description:
      "A genesis-tier neon portrait crafted for collectors exploring futuristic identity on Ethereum.",
    bids: [
      { id: "bid-101", bidder: "0x71C...9A4B", amountEth: 2.45, timestamp: "12m ago" },
      { id: "bid-100", bidder: "0x39F...2D1E", amountEth: 2.1, timestamp: "1h ago" },
    ],
  },
  {
    id: "nft-2",
    tokenId: "#3910",
    title: "Neon Samurai",
    creator: "@sora_studio",
    category: "trending",
    priceEth: 3.2,
    likes: 263,
    image: nft2,
    description:
      "Hand-layered synthwave armor rendered with sharp chromatic edges and verified provenance.",
    bids: [
      { id: "bid-102", bidder: "0x9A2...7F04", amountEth: 3.2, timestamp: "28m ago" },
      { id: "bid-103", bidder: "0x55B...1C88", amountEth: 2.85, timestamp: "3h ago" },
    ],
  },
  {
    id: "nft-3",
    tokenId: "#5174",
    title: "Prism Oracle",
    creator: "@nova.art",
    category: "virtual",
    priceEth: 1.85,
    likes: 142,
    image: nft3,
    description:
      "Interactive virtual artifact designed for spatial galleries and metaverse avatar collections.",
    bids: [{ id: "bid-104", bidder: "0x44E...8A20", amountEth: 1.85, timestamp: "45m ago" }],
  },
  {
    id: "nft-4",
    tokenId: "#6092",
    title: "Astral Flux",
    creator: "@lyra_labs",
    category: "video",
    priceEth: 2.9,
    likes: 219,
    image: nft4,
    description: "Looping audio-reactive 4K motion piece minted as an ultra-rare 1/1 edition.",
    bids: [
      { id: "bid-105", bidder: "0x18D...6E3F", amountEth: 2.9, timestamp: "19m ago" },
      { id: "bid-106", bidder: "0x82A...4B91", amountEth: 2.5, timestamp: "2h ago" },
    ],
  },
  {
    id: "nft-5",
    tokenId: "#7218",
    title: "Vortex Pulse",
    creator: "@mochrks",
    category: "trending",
    priceEth: 4.1,
    likes: 340,
    image: nft5,
    description:
      "Flagship collector drop from Mochrks featuring luminous magenta and cyan spectral geometry.",
    bids: [
      { id: "bid-107", bidder: "0xC11...09FA", amountEth: 4.1, timestamp: "5m ago" },
      { id: "bid-108", bidder: "0x7F3...3E55", amountEth: 3.75, timestamp: "50m ago" },
    ],
  },
  {
    id: "nft-6",
    tokenId: "#1184",
    title: "Hologram Drift",
    creator: "@zenith3d",
    category: "video",
    priceEth: 1.65,
    likes: 98,
    image: nft6,
    description:
      "Cinematic holographic study blending analog tape textures with procedural Web3 motion.",
    bids: [{ id: "bid-109", bidder: "0x61C...B410", amountEth: 1.65, timestamp: "1h ago" }],
  },
  {
    id: "nft-7",
    tokenId: "#4430",
    title: "Obsidian Realm",
    creator: "@aether_arc",
    category: "virtual",
    priceEth: 2.75,
    likes: 175,
    image: nft7,
    description:
      "Virtual architectural monument ready for Unreal & WebXR virtual land deployments.",
    bids: [{ id: "bid-110", bidder: "0x90E...51AB", amountEth: 2.75, timestamp: "2h ago" }],
  },
  {
    id: "nft-8",
    tokenId: "#9502",
    title: "Solaris Echo",
    creator: "@kairo.eth",
    category: "trending",
    priceEth: 3.55,
    likes: 289,
    image: nft8,
    description:
      "Radiant collector edition exploring solar flare palettes and crystalline reflections.",
    bids: [
      { id: "bid-111", bidder: "0x2B4...F821", amountEth: 3.55, timestamp: "33m ago" },
      { id: "bid-112", bidder: "0x14C...7A09", amountEth: 3.2, timestamp: "4h ago" },
    ],
  },
  {
    id: "nft-9",
    tokenId: "#2845",
    title: "Quantum Muse",
    creator: "@nova.art",
    category: "video",
    priceEth: 2.15,
    likes: 156,
    image: nft9,
    description:
      "Generative shader performance captured at 60fps with immutable on-chain metadata.",
    bids: [{ id: "bid-113", bidder: "0x77D...2E19", amountEth: 2.15, timestamp: "3h ago" }],
  },
  {
    id: "nft-10",
    tokenId: "#6619",
    title: "Meta Horizon",
    creator: "@zenith3d",
    category: "virtual",
    priceEth: 1.95,
    likes: 131,
    image: nft10,
    description:
      "Expansive virtual sanctuary crafted for social VR exhibitions and digital art vaults.",
    bids: [{ id: "bid-114", bidder: "0xE03...9C44", amountEth: 1.95, timestamp: "5h ago" }],
  },
];

export const features: FeatureItem[] = [
  {
    id: "feature-1",
    icon: star,
    title: "Digital Art Exhibition",
    content:
      "Allows users to browse, evaluate, and purchase NFTs. Exhibitions feature digital art, motion videos, and virtual collectibles from top artists worldwide.",
    actionType: "market",
  },
  {
    id: "feature-2",
    icon: shield,
    title: "Auto Auction Feature",
    content:
      "The auto auction engine lets collectors place verified bids seamlessly on rare drops with real-time bidding transparency.",
    actionType: "auction",
  },
  {
    id: "feature-3",
    icon: send,
    title: "Crypto Wallet Integration",
    content:
      "Instant crypto wallet integration lets you connect MetaMask, WalletConnect, or Coinbase to collect and mint NFTs using Ethereum.",
    actionType: "wallet",
  },
];

export const baseStats = {
  activeUsers: 3800,
  nftArtCount: 230200,
  transactionCount: 1200,
} as const;

export const clients: ClientItem[] = [
  { id: "client-1", name: "Airbnb", logo: airbnb },
  { id: "client-2", name: "Binance", logo: binance },
  { id: "client-3", name: "Coinbase", logo: coinbase },
  { id: "client-4", name: "Dropbox", logo: dropbox },
];

export const footerInfoMap: Record<string, ModalContext> = {
  "how-it-works": {
    title: "How Mochrks NFT Works",
    subtitle: "Decentralized Collecting & Minting",
    body: "1. Connect your Ethereum wallet in one click.\n2. Explore curated drops across Trending, Video, and Virtual categories.\n3. Place transparent live bids or mint your own 1/1 NFT directly onto the live marketplace grid.",
  },
  terms: {
    title: "Terms & Services",
    subtitle: "Platform Ownership & Guidelines",
    body: "All artworks minted or traded on Mochrks carry cryptographic provenance. Creators retain original copyright while collectors receive verifiable token ownership and transfer rights on-chain.",
  },
  "help-center": {
    title: "Help Center",
    subtitle: "24/7 Collector & Creator Support",
    body: "Need help connecting your wallet, adjusting gas settings, or verifying a creator badge? Reach our Web3 support specialists at support@mochrks.nft or join our community channels.",
  },
  suggestions: {
    title: "Community Suggestions",
    subtitle: "Shape the Marketplace Roadmap",
    body: "We build Mochrks alongside our artists and collectors. Upcoming features include multi-chain Polygon support, creator royalties analytics, and live exhibition rooms.",
  },
  blog: {
    title: "Mochrks Journal & Blog",
    subtitle: "Latest Web3 Art & Drop Insights",
    body: "Read weekly interviews with featured digital sculptors, deep dives on generative motion art, and tips for launching your first verified NFT collection.",
  },
  "become-partner": {
    title: "Become a Partner",
    subtitle: "Ecosystem & Gallery Collaborations",
    body: "Partner with Mochrks to host exclusive drops, brand activations, and virtual gallery showcases reaching over 323k+ active NFT enthusiasts.",
  },
};

export const footerLinks: FooterColumn[] = [
  {
    title: "Useful Links",
    links: [
      { name: "Content", href: "#market" },
      { name: "How it Works", infoKey: "how-it-works" },
      { name: "Create", modalAction: "create-nft" },
      { name: "Explore", href: "#market" },
      { name: "Terms & Services", infoKey: "terms" },
    ],
  },
  {
    title: "Community",
    links: [
      { name: "Help Center", infoKey: "help-center" },
      { name: "Partners", href: "#clients" },
      { name: "Suggestions", infoKey: "suggestions" },
      { name: "Blog", infoKey: "blog" },
      { name: "Newsletters", href: "#subscribe" },
    ],
  },
  {
    title: "Partner",
    links: [
      { name: "Our Partner", href: "#clients" },
      { name: "Become a Partner", infoKey: "become-partner" },
    ],
  },
];

export const socialMedia: SocialMediaItem[] = [
  {
    id: "social-media-1",
    name: "Instagram",
    icon: instagram,
    link: "https://www.instagram.com/",
  },
  {
    id: "social-media-2",
    name: "Facebook",
    icon: facebook,
    link: "https://www.facebook.com/",
  },
  {
    id: "social-media-3",
    name: "LinkedIn",
    icon: linkedin,
    link: "https://www.linkedin.com/",
  },
];
