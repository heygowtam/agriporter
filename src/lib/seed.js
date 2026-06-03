import { calculateSettlement } from './calculations';
import { PAYMENT_STATUS } from './constants';
import { defaultSupportInfo } from './migrate';

export function createSeedData() {
  const clients = [
    {
      id: 'client-1',
      name: 'Riverdale Farms',
      role: 'Vendor',
      email: 'office@riverdale.local',
      phone: '02 6000 1001',
      address: '12 River Rd, Wagga Wagga NSW',
      notes: 'Preferred vendor — Angus specialist',
    },
    {
      id: 'client-2',
      name: 'Metro Meats Co',
      role: 'Buyer',
      email: 'buyers@metromeats.local',
      phone: '02 6000 2002',
      address: '88 Industrial Ave, Sydney NSW',
      notes: 'Net 7 payment terms',
    },
    {
      id: 'client-3',
      name: 'Green Valley Trading',
      role: 'Both',
      email: 'trade@greenvalley.local',
      phone: '02 6000 3003',
      address: '5 Valley Way, Albury NSW',
      notes: '',
    },
  ];

  const products = [
    {
      id: 'product-1',
      name: 'Angus Steer',
      category: 'Cattle',
      description: 'Premium Angus steer, yard-weighed',
    },
    {
      id: 'product-2',
      name: 'Merino Sheep',
      category: 'Sheep',
      description: 'Merino wether and ewe lines',
    },
    {
      id: 'product-3',
      name: 'Hereford Heifer',
      category: 'Cattle',
      description: 'Hereford heifer, grass-fed',
    },
  ];

  const saleEvents = [
    {
      id: 'event-1',
      name: 'Friday Market',
      date: '2026-05-30',
      location: 'Wagga Wagga',
    },
  ];

  const lotInputs = [
    {
      id: 'lot-1',
      saleEventId: 'event-1',
      vendorId: 'client-1',
      buyerId: 'client-2',
      productId: 'product-1',
      rfid: 100234,
      weight: 420,
      pricePerKg: 4.85,
      createdAt: '2026-05-30T09:15:00.000Z',
    },
    {
      id: 'lot-2',
      saleEventId: 'event-1',
      vendorId: 'client-1',
      buyerId: 'client-3',
      productId: 'product-2',
      rfid: 100891,
      weight: 68,
      pricePerKg: 6.2,
      createdAt: '2026-05-30T10:42:00.000Z',
    },
    {
      id: 'lot-3',
      saleEventId: 'event-1',
      vendorId: 'client-3',
      buyerId: 'client-2',
      productId: 'product-3',
      rfid: 101445,
      weight: 385,
      pricePerKg: 5.1,
      createdAt: '2026-05-30T11:30:00.000Z',
    },
  ];

  const lots = lotInputs.map((input) => {
    const settlement = calculateSettlement(input.weight, input.pricePerKg);
    return {
      ...input,
      ...settlement,
      buyerStatus: PAYMENT_STATUS.UNPAID,
      vendorStatus: PAYMENT_STATUS.UNPAID,
    };
  });

  return {
    clients,
    products,
    saleEvents,
    lots,
    supportInfo: defaultSupportInfo(),
    salesUploads: [],
  };
}
