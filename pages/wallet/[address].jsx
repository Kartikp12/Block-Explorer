// pages/wallet/[address].js
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { ethers } from "ethers";  

export default function WalletPage() {
    const router = useRouter();
    const { address } = router.query;

    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        if (!address) return;

        const fetchTx = async () => {
            const res = await fetch(`/api/wallet-transactions?address=${address}`);
            const data = await res.json();
            setTransactions(data.transactions);
        };

        fetchTx();
        console.log(transactions);

    }, [address]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100 px-4 py-8">
            <h1 className="text-3xl font-extrabold mb-8 text-blue-700 text-center drop-shadow">
                Wallet Address : <span className="break-all text-black">{address}</span>
                <span className="block text-base font-medium text-gray-500 mt-2">(only on ethereum Main Net)</span>
            </h1>
            <ul className="flex flex-col items-center w-full">
                {transactions.map((tx) => (
                    <li
                        key={tx.hash}
                        className="mb-6 p-6 border border-blue-200 rounded-xl shadow-lg bg-white w-full max-w-2xl flex flex-col items-start hover:shadow-2xl transition"
                    >
                        <p className="break-all mb-2">
                            <span className="font-semibold text-blue-700">Hash:</span> <span className="text-gray-800">{tx.hash}</span>
                        </p>
                        <p className="break-all mb-2">
                            <span className="font-semibold text-blue-700">From:</span> <span className="text-gray-800">{tx.from}</span>
                        </p>
                        <p className="break-all mb-2">
                            <span className="font-semibold text-blue-700">To:</span> <span className="text-gray-800">{tx.to}</span>
                        </p>
                        <p>
                            <span className="font-semibold text-blue-700">Value:</span> <span className="text-green-600">{ethers.utils.formatEther(tx.value)} ETH</span>
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
