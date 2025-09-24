import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { utils } from "ethers";

const Transactions = () => {
  const router = useRouter();
  const [transactions, setTransactions] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(null);

  // run effect only when the router is ready and blockNumber exists
  useEffect(() => {
    if (!router.isReady || !router.query.blockNumber) return;

    const { blockNumber } = router.query;

    async function fetchTransactions() {
      try {
        const res = await fetch(`/api/transactions?blockNumber=${blockNumber}`);
        const data = await res.json();
        setTransactions(data.transactions || []);
        setSelectedBlock(data.blockNumber);
      } catch (err) {
        console.error("Error fetching transactions:", err);
      }
    }

    fetchTransactions();
  }, [router.isReady, router.query.blockNumber]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8">
      <h3 className="text-2xl font-bold text-center mb-6 text-blue-700">
        Here's the transactions of{" "}
        <span className="text-black">{selectedBlock}</span> block
      </h3>

      <div className="w-full max-w-3xl">
        {transactions.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No transactions found.
          </div>
        ) : (
          <div className="grid gap-4">
            {transactions.map((tx) => (
              <div
                key={tx.hash}
                className="border rounded-lg shadow-sm bg-white p-4 transition hover:shadow-lg"
              >
                <p className="break-all">
                  <span className="font-semibold text-gray-700">Hash:</span>{" "}
                  {tx.hash}
                </p>
                <p className="break-all">
                  <span className="font-semibold text-gray-700">From:</span>{" "}
                  {tx.from}
                </p>
                <p className="break-all">
                  <span className="font-semibold text-gray-700">To:</span>{" "}
                  {tx.to}
                </p>
                <p>
                  <span className="font-semibold text-gray-700">Value:</span>{" "}
                  {utils.formatEther(tx.value)} ETH
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;
