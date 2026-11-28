import { baseStats } from "../../data";
import { useAppSelector } from "../../store/hooks";

const formatCompactArtCount = (count: number) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k+`;
  }
  return `${count}+`;
};

const Stats = () => {
  const mintedCount = useAppSelector((state) => state.nft.mintedCount);
  const bidsPlacedCount = useAppSelector((state) => state.nft.bidsPlacedCount);
  const isConnected = useAppSelector((state) => state.wallet.isConnected);

  const liveStats = [
    {
      id: "stats-1",
      title: "User Active",
      value: `${(baseStats.activeUsers + (isConnected ? 1 : 0)).toLocaleString()}+`,
    },
    {
      id: "stats-2",
      title: "NFT Art",
      value:
        mintedCount > 0
          ? `${(baseStats.nftArtCount + mintedCount).toLocaleString()}`
          : formatCompactArtCount(baseStats.nftArtCount),
    },
    {
      id: "stats-3",
      title: "Transaction",
      value: `${(baseStats.transactionCount + bidsPlacedCount + mintedCount).toLocaleString()}+`,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 sm:gap-8 w-full max-w-[540px]">
      {liveStats.map((stat) => (
        <div key={stat.id} className="flex flex-col items-start sm:items-center">
          <p className="font-poppins font-semibold xs:text-[26px] text-[19px] xs:leading-[38px] leading-[30px] text-white">
            {stat.value}
          </p>
          <p className="font-poppins font-normal xs:text-[15px] text-[11px] xs:leading-[22px] leading-[18px] text-gradient uppercase tracking-wide mt-0.5">
            {stat.title}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Stats;
