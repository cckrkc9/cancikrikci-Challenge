import { Transaction } from "@mysten/sui/transactions";

export const cancelListing = (packageId: string, listHeroId: string) => {
  const tx = new Transaction();
  
  tx.moveCall({
    target: `${packageId}::marketplace::cancel_listing`,
    arguments: [
      tx.object(listHeroId),
    ],
  });
  
  return tx;
};

