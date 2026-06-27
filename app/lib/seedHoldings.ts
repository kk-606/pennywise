import { Holding } from "./types";

export const SEED_HOLDINGS: Holding[] = [
  { id: "h1", cls: "realestate", name: "Bandra Apartment", ticker: "PROP", units: 1, unitLabel: "unit", value: 420000, cost: 300000, day: 0.2, icon: "house" },
  { id: "h2", cls: "stocks", name: "Apple", ticker: "AAPL", units: 430, unitLabel: "shares", value: 96000, cost: 60000, day: 0.8, icon: "bars" },
  { id: "h3", cls: "stocks", name: "NVIDIA", ticker: "NVDA", units: 340, unitLabel: "shares", value: 62400, cost: 28000, day: 9.2, icon: "growth" },
  { id: "h4", cls: "stocks", name: "Microsoft", ticker: "MSFT", units: 150, unitLabel: "shares", value: 71600, cost: 50000, day: 0.4, icon: "bars" },
  { id: "h5", cls: "stocks", name: "Amazon", ticker: "AMZN", units: 260, unitLabel: "shares", value: 50000, cost: 42000, day: -0.6, icon: "bars" },
  { id: "h6", cls: "funds", name: "Vanguard 500 Index", ticker: "VFIAX", units: 180, unitLabel: "units", value: 98200, cost: 70000, day: 1.1, icon: "pie" },
  { id: "h7", cls: "funds", name: "Fidelity Contrafund", ticker: "FCNTX", units: 430, unitLabel: "units", value: 71800, cost: 60000, day: 0.3, icon: "pie" },
  { id: "h8", cls: "funds", name: "PPFAS Flexi Cap", ticker: "PPFAS", units: 920, unitLabel: "units", value: 70000, cost: 55000, day: 0.5, icon: "pie" },
  { id: "h9", cls: "etfs", name: "Invesco QQQ", ticker: "QQQ", units: 140, unitLabel: "units", value: 71500, cost: 50000, day: 1.8, icon: "layers" },
  { id: "h10", cls: "etfs", name: "Vanguard Total Mkt", ticker: "VTI", units: 200, unitLabel: "units", value: 58500, cost: 48000, day: 0.6, icon: "layers" },
  { id: "h11", cls: "etfs", name: "Schwab Intl Equity", ticker: "SCHF", units: 740, unitLabel: "units", value: 30000, cost: 28000, day: 0.2, icon: "layers" },
  { id: "h12", cls: "crypto", name: "Bitcoin", ticker: "BTC", units: 0.78, unitLabel: "coins", value: 54800, cost: 30000, day: -3.4, icon: "bitcoin" },
  { id: "h13", cls: "crypto", name: "Ethereum", ticker: "ETH", units: 7.4, unitLabel: "coins", value: 26200, cost: 18000, day: -1.2, icon: "ethereum" },
  { id: "h14", cls: "crypto", name: "Solana", ticker: "SOL", units: 42, unitLabel: "coins", value: 9000, cost: 6000, day: 2.1, icon: "hexagon" },
  { id: "h15", cls: "gold", name: "Gold (sovereign)", ticker: "XAU", units: 1200, unitLabel: "g", value: 60000, cost: 40000, day: 0.4, icon: "goldbars" },
  { id: "h16", cls: "silver", name: "Silver bars", ticker: "XAG", units: 4000, unitLabel: "g", value: 15000, cost: 12000, day: -0.3, icon: "goldbars" },
  { id: "h17", cls: "cash", name: "HDFC Savings", ticker: "CASH", units: 1, unitLabel: "acct", value: 30000, cost: 30000, day: 0, icon: "banknote" },
  { id: "h18", cls: "cash", name: "Chase Checking", ticker: "CASH", units: 1, unitLabel: "acct", value: 15000, cost: 15000, day: 0, icon: "wallet" },
];
