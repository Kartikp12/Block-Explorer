import alchemy from "../../lib/alchemy";

export default async function handler(req, res) {

    const blocks = [];
    const latestBlockNumber = await alchemy.core.getBlockNumber();

    for (let i =0 ; i<5 ; i++){
        const block = await alchemy.core.getBlock(latestBlockNumber - i);
        blocks.push(block);
       
    }
    res.status(200).json(blocks);
}