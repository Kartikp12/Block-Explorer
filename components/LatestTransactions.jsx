import React, { use, useEffect, useState } from 'react'
import { ethers } from "ethers";
const LatestTransactions = () => {

    const [transactions, setTransactions] = useState([])
    const [blockNumber, setBlockNumber] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch('/api/latest-trans')
            const data = await res.json()
            setTransactions(data.transactions)
            setBlockNumber(data.blockNumber)
        }
        fetchData();
    }, [])

    return (
        <div>
            <h1 className="text-2xl font-bold text-center my-6"> Here's the Latest Transactions  </h1>
            <ul className="flex flex-col items-center">
                {transactions.map((tx) => (
                    <li key={tx.hash} className="mb-4 p-4 border rounded shadow-sm bg-white w-full max-w-xl flex flex-col items-center">
                        <p className="break-all text-center"><span className="font-semibold text-gray-700">Hash:</span> {tx.hash}</p>
                        <p className="break-all text-center"><span className="font-semibold text-gray-700">From:</span> {tx.from}</p>
                        <p className="break-all text-center"><span className="font-semibold text-gray-700">To:</span> {tx.to}</p>
                        <p className="text-center">
                            <span className="font-semibold text-gray-700">Value:</span>{" "}
                            {ethers.utils.formatEther(tx.value)} ETH
                        </p>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default LatestTransactions
