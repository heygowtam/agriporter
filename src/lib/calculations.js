import { COMMISSION_RATE, YARD_LEVY } from './constants';

export function calculateSettlement(weight, pricePerKg) {
  const grossPrice = weight * pricePerKg;
  const agencyCommission = grossPrice * COMMISSION_RATE;
  const yardLevy = YARD_LEVY;
  const totalAgencyRevenue = agencyCommission + yardLevy;
  const vendorNetPayout = grossPrice - totalAgencyRevenue;

  return {
    grossPrice,
    agencyCommission,
    yardLevy,
    totalAgencyRevenue,
    vendorNetPayout,
  };
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
