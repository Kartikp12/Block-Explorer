import React, { use, useEffect, useState } from 'react'
import Link from "next/link";
import { useRouter } from 'next/router';

const LatestBlocks = () => {
  const [blocks, setBlocks] = useState([])

  const router = useRouter()

  useEffect(() => {
    const fetchBlocks = async () => {
      try {
        const response = await fetch('/api/blocks');
        const data = await response.json();
        setBlocks(data);
      } catch (error) {
        console.error('Error fetching blocks:', error);
      }
    };

    fetchBlocks();
  }, [])


  return (
    <div>
      <h1 className="text-2xl font-bold text-center my-6">
        here's the {blocks.length} Latest Blocks
      </h1>
      <ul className="flex flex-col items-center">
        {blocks.map((block) => (
          <li
            key={block.number}
            className="mb-4 p-4 border rounded shadow-sm bg-white w-full max-w-xl flex flex-col items-center"
          >
            <p className="text-center">Block Number: {block.number}</p>
            <p className="text-center">Timestamp: {new Date(block.timestamp * 1000).toLocaleString()}</p>
            <p className="text-center">Transactions: {block.transactions.length}</p>
            <Link href="/transactions">
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                onClick={() => router.push(`/transactions?blockNumber=${block.number}`)}
              >
                Show Transactions
              </button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default LatestBlocks
