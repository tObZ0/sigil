import { createPublicClient, defineChain, http, type Address } from "viem";

// Kinetiq's Elysium: an L2 that settles to HyperEVM, gas in HYPE. Chain id and
// RPC checked against the RPC itself; the explorer is Kinetiq's own.
export const elysium = defineChain({
  id: 99901,
  name: "Elysium",
  nativeCurrency: { name: "HYPE", symbol: "HYPE", decimals: 18 },
  rpcUrls: { default: { http: ["https://rpc.elysium.kinetiq.xyz"] } },
  blockExplorers: { default: { name: "Elysium explorer", url: "https://elysium.kinetiq.xyz" } },
});

export const localChain = defineChain({
  id: 31337,
  name: "Sigil local",
  nativeCurrency: { name: "HYPE", symbol: "HYPE", decimals: 18 },
  rpcUrls: { default: { http: ["http://127.0.0.1:8546"] } },
});

export const IS_LOCAL = process.env.NEXT_PUBLIC_RELAY_NETWORK === "local";
export const chain = IS_LOCAL ? localChain : elysium;
export const RELAY_ADDRESS = (process.env.NEXT_PUBLIC_RELAY_ADDRESS ?? "") as Address;
export const FROM_BLOCK = BigInt(process.env.NEXT_PUBLIC_RELAY_FROM_BLOCK || "0");
// ZEC bids and the onion need the relayer server; sites without one (Vercel) hide them.
export const ZEC_ON = process.env.NEXT_PUBLIC_ZEC === "on";
export const DEPLOYED = /^0x[0-9a-fA-F]{40}$/.test(RELAY_ADDRESS);

export const publicClient = createPublicClient({ chain, transport: http() });

export const explorer = (path: string) => (chain.blockExplorers ? `${chain.blockExplorers.default.url}/${path}` : null);
