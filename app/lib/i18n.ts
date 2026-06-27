import { Lang } from "./types";

export interface Strings {
  netWorth: string;
  invested: string;
  totalGain: string;
  thisMonth: string;
  addHolding: string;
  trend: string;
  byAssetClass: string;
  dashboard: string;
  holdingsTitle: string;
  ofNetWorth: string;
  holdings: string;
  holding: string;
  today: string;
  allTime: string;
  value: string;
  gain: string;
  units: string;
  holdingCol: string;
  name: string;
  ticker: string;
  assetClass: string;
  chooseIcon: string;
  quantity: string;
  costBasis: string;
  dayChange: string;
  cancel: string;
  add: string;
  save: string;
  delete: string;
  optional: string;
}

export const I18N: Record<Lang, Strings> = {
  EN: {
    netWorth: "Total net worth",
    invested: "Invested",
    totalGain: "Total gain",
    thisMonth: "this month",
    addHolding: "Add holding",
    trend: "Net worth trend",
    byAssetClass: "By asset class",
    dashboard: "Dashboard",
    holdingsTitle: "Holdings",
    ofNetWorth: "of net worth",
    holdings: "holdings",
    holding: "holding",
    today: "today",
    allTime: "all-time",
    value: "Value",
    gain: "Gain",
    units: "Units",
    holdingCol: "Holding",
    name: "Name",
    ticker: "Ticker",
    assetClass: "Asset class",
    chooseIcon: "Choose an icon",
    quantity: "Quantity",
    costBasis: "Cost basis",
    dayChange: "Day change",
    cancel: "Cancel",
    add: "Add",
    save: "Save changes",
    delete: "Delete",
    optional: "optional",
  },
  HI: {
    netWorth: "कुल नेट वर्थ",
    invested: "निवेशित",
    totalGain: "कुल लाभ",
    thisMonth: "इस महीने",
    addHolding: "होल्डिंग जोड़ें",
    trend: "नेट वर्थ रुझान",
    byAssetClass: "एसेट क्लास अनुसार",
    dashboard: "डैशबोर्ड",
    holdingsTitle: "होल्डिंग्स",
    ofNetWorth: "नेट वर्थ का",
    holdings: "होल्डिंग्स",
    holding: "होल्डिंग",
    today: "आज",
    allTime: "कुल",
    value: "मूल्य",
    gain: "लाभ",
    units: "यूनिट",
    holdingCol: "होल्डिंग",
    name: "नाम",
    ticker: "टिकर",
    assetClass: "एसेट क्लास",
    chooseIcon: "आइकन चुनें",
    quantity: "मात्रा",
    costBasis: "लागत",
    dayChange: "दिन का बदलाव",
    cancel: "रद्द करें",
    add: "जोड़ें",
    save: "सहेजें",
    delete: "हटाएं",
    optional: "वैकल्पिक",
  },
};
