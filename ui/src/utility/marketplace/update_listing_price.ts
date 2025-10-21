import { Transaction } from "@mysten/sui/transactions";

export const updateListingPrice = (packageId: string, listHeroId: string, newPriceInSui: string) => {
  const tx = new Transaction();
  
  const newPriceInMist = BigInt(parseFloat(newPriceInSui) * 1_000_000_000);
  
  tx.moveCall({
    target: `${packageId}::marketplace::update_listing_price`,
    arguments: [
      tx.object(listHeroId),
      tx.pure.u64(newPriceInMist),
    ],
  });
  
  return tx;
};

