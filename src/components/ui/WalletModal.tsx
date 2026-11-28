import { Check, Copy, LogOut, ShieldCheck, Wallet } from "lucide-react";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { connectWallet, disconnectWallet } from "../../store/slices/walletSlice";
import { closeModal, showToast } from "../../store/slices/uiSlice";
import type { WalletProvider } from "../../types";
import Modal from "./Modal";
import Button from "./Button";

const providers: { name: WalletProvider; description: string; badge: string }[] = [
  {
    name: "MetaMask",
    description: "Popular browser extension & mobile Ethereum wallet",
    badge: "Recommended",
  },
  {
    name: "WalletConnect",
    description: "Scan QR code to connect 300+ mobile Web3 wallets",
    badge: "Multi-Chain",
  },
  {
    name: "Coinbase",
    description: "Self-custody wallet powered by Coinbase ecosystem",
    badge: "Instant",
  },
];

const WalletModal = () => {
  const dispatch = useAppDispatch();
  const isOpen = useAppSelector((state) => state.ui.activeModal === "wallet");
  const wallet = useAppSelector((state) => state.wallet);
  const [copied, setCopied] = useState(false);

  const handleConnect = (provider: WalletProvider) => {
    dispatch(connectWallet(provider));
    dispatch(showToast({ message: `Connected to ${provider} wallet`, variant: "success" }));
  };

  const handleDisconnect = () => {
    dispatch(disconnectWallet());
    dispatch(showToast({ message: "Wallet disconnected", variant: "info" }));
    dispatch(closeModal());
  };

  const handleCopyAddress = async () => {
    if (!wallet.address) return;
    try {
      await navigator.clipboard.writeText(wallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      dispatch(showToast({ message: "Unable to copy address", variant: "error" }));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => dispatch(closeModal())}
      title={wallet.isConnected ? "Connected Wallet" : "Connect Your Wallet"}
      subtitle={
        wallet.isConnected
          ? `Active session via ${wallet.provider}`
          : "Select a Web3 wallet provider to place bids and mint NFTs."
      }
    >
      {wallet.isConnected && wallet.address ? (
        <div className="space-y-5">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-dimWhite">Wallet Address</span>
              <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Ethereum Mainnet
              </span>
            </div>

            <div className="flex items-center justify-between gap-2 bg-[#08030A]/70 rounded-xl px-3 py-2.5 border border-white/10">
              <code className="text-xs sm:text-sm text-white truncate">{wallet.address}</code>
              <button
                type="button"
                onClick={handleCopyAddress}
                aria-label="Copy wallet address"
                className="p-1.5 rounded-lg text-dimWhite hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="pt-2 flex items-baseline justify-between border-t border-white/10">
              <span className="text-sm text-dimWhite">Available Balance</span>
              <span className="text-2xl font-semibold text-gradient">
                {wallet.balanceEth.toFixed(3)} ETH
              </span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-white mb-2.5">Recent Activity</h4>
            {wallet.activities.length === 0 ? (
              <p className="text-sm text-dimWhite">No wallet activity yet.</p>
            ) : (
              <ul className="space-y-2 max-h-44 overflow-y-auto pr-1">
                {wallet.activities.slice(0, 6).map((act) => (
                  <li
                    key={act.id}
                    className="flex items-center justify-between gap-3 rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs sm:text-sm"
                  >
                    <div className="min-w-0">
                      <p className="text-white font-medium truncate">{act.title}</p>
                      <p className="text-xs text-dimWhite">{act.timestamp}</p>
                    </div>
                    {typeof act.amountEth === "number" && (
                      <span className="text-xs font-semibold text-[#f3a6e6] shrink-0">
                        -{act.amountEth.toFixed(2)} ETH
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button
              variant="dark"
              onClick={() => dispatch(closeModal())}
              className="!h-11 !px-5 !text-sm min-w-[128px]"
            >
              Done
            </Button>
            <button
              type="button"
              onClick={handleDisconnect}
              className="inline-flex items-center justify-center gap-2 h-11 px-5 min-w-[128px] rounded-[10px] border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-poppins text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
              Disconnect
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {providers.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => handleConnect(item.name)}
              className="w-full flex items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#C620A6] text-left transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C75AF6]"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#C620A6]/20 border border-[#C620A6]/40 flex items-center justify-center text-[#f3a6e6] group-hover:bg-[#C620A6] group-hover:text-white transition-colors shrink-0">
                  <Wallet className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-white text-base">{item.name}</p>
                  <p className="text-xs text-dimWhite mt-0.5">{item.description}</p>
                </div>
              </div>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/10 text-secondary shrink-0">
                {item.badge}
              </span>
            </button>
          ))}

          <p className="flex items-center gap-2 text-xs text-dimWhite pt-2">
            <ShieldCheck className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
            Simulated Web3 wallet connection with 14.85 ETH demo balance for bidding &amp; minting.
          </p>
        </div>
      )}
    </Modal>
  );
};

export default WalletModal;
