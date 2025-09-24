import { Alchemy, Network } from "alchemy-sdk";

const settings = {
  apiKey: process.env.NEXT_PUBLIC_ALCHEMY_KEY,
  network: Network.ETH_MAINNET,
  websocket: process.env.NEXT_PUBLIC_ALCHEMY_WS,
};

const alchemy = new Alchemy(settings);
export default alchemy