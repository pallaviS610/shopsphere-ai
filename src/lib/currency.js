export const USD_TO_INR_RATE = 86;

export function usdToInr(price) {
  return Number(price) * USD_TO_INR_RATE;
}

export function inrToUsd(price) {
  return Number(price) / USD_TO_INR_RATE;
}

export function formatInr(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(usdToInr(price));
}