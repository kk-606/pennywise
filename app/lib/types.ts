export type Currency = "USD" | "INR";
export type Lang = "EN" | "HI";
export type View = "dashboard" | "class";
export type Range = "1M" | "1Y" | "ALL";

export type AssetClassKey =
  | "realestate"
  | "stocks"
  | "funds"
  | "etfs"
  | "crypto"
  | "gold"
  | "silver"
  | "cash";

export interface Holding {
  id: string;
  cls: AssetClassKey;
  name: string;
  ticker: string;
  units: number;
  unitLabel: string;
  value: number; // stored in USD
  cost: number; // stored in USD
  day: number; // day change %
  icon: string;
}

export interface HoldingFormState {
  cls: AssetClassKey;
  name: string;
  ticker: string;
  icon: string;
  units: string;
  price: string;
  value: string;
  cost: string;
  day: string;
}
