import alchemy from "../../lib/alchemy";



export default async function handler(req , res ) {


    const { blockNumber } = req.query

    const blockNum = parseInt(blockNumber, 10);

    const block = await alchemy.core.getBlockWithTransactions(Number(blockNum))



    res.status(200).json({blockNumber : block.number , 
    transactions : block.transactions,
    })

    

    
}