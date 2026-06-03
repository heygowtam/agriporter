import { PAYMENT_STATUS } from './constants';

export function getDashboardMetrics({ lots }) {
  const buyerDebt = lots
    .filter((l) => l.buyerStatus === PAYMENT_STATUS.UNPAID)
    .reduce((sum, l) => sum + l.grossPrice, 0);

  const vendorCredit = lots
    .filter((l) => l.vendorStatus === PAYMENT_STATUS.UNPAID)
    .reduce((sum, l) => sum + l.vendorNetPayout, 0);

  const agencyRevenue = lots.reduce((sum, l) => sum + l.totalAgencyRevenue, 0);

  return { buyerDebt, vendorCredit, agencyRevenue };
}

export function getSalesByProduct({ lots, products }) {
  return products.map((product) => {
    const productLots = lots.filter((l) => l.productId === product.id);
    const volume = productLots.reduce((sum, l) => sum + l.weight, 0);
    const gross = productLots.reduce((sum, l) => sum + l.grossPrice, 0);
    return {
      id: product.id,
      name: product.name,
      lotCount: productLots.length,
      volume,
      gross,
    };
  });
}

export function getUnpaidDebtors({ lots, clients }) {
  return lots
    .filter((l) => l.buyerStatus === PAYMENT_STATUS.UNPAID)
    .map((lot) => ({
      lot,
      client: clients.find((c) => c.id === lot.buyerId),
    }));
}

export function getUnpaidCreditors({ lots, clients }) {
  return lots
    .filter((l) => l.vendorStatus === PAYMENT_STATUS.UNPAID)
    .map((lot) => ({
      lot,
      client: clients.find((c) => c.id === lot.vendorId),
    }));
}
