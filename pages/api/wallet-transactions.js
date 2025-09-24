// pages/api/wallet-transactions.js
import { getWalletTransactions } from "../../lib/etherscan";

export default async function handler(req, res) {
  const { address } = req.query;

  if (!address || !address.startsWith("0x")) {
    return res.status(400).json({ error: "Invalid wallet address" });
  }

  try {
    const transactions = await getWalletTransactions(address);
    res.status(200).json({ transactions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
