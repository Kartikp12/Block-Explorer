import { time } from "console";
import alchemy from "../../lib/alchemy";
import { getLatestBlockNumber , getBlockWithTransactionsByNumber } from "../../lib/etherscan";

export default async function handler(req , res ) {
    const latestBlockNumber = await getLatestBlockNumber();
    const block = await getBlockWithTransactionsByNumber(latestBlockNumber);
    const transactions = block.transactions.slice(0, 10) ; 
    res.status(200).json({blockNumber : block.number ,
        timestamp : block.timestamp ,
    transactions ,
    })
}