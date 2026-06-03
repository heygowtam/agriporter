import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { calculateSettlement } from '../lib/calculations';
import { PAYMENT_STATUS } from '../lib/constants';
import { migrateState } from '../lib/migrate';
import { createSeedData } from '../lib/seed';
import { createId, loadState, saveState } from '../lib/storage';

const DataContext = createContext(null);

function initState() {
  const stored = loadState();
  if (stored) return migrateState(stored);
  const seed = createSeedData();
  saveState(seed);
  return seed;
}

export function DataProvider({ children }) {
  const [state, setState] = useState(initState);

  const persist = useCallback((updater) => {
    setState((prev) => {
      const next = migrateState(typeof updater === 'function' ? updater(prev) : updater);
      saveState(next);
      return next;
    });
  }, []);

  const addClient = useCallback(
    (clientData) => {
      persist((prev) => ({
        ...prev,
        clients: [...prev.clients, { id: createId(), ...clientData }],
      }));
    },
    [persist],
  );

  const updateClient = useCallback(
    (id, clientData) => {
      persist((prev) => ({
        ...prev,
        clients: prev.clients.map((c) => (c.id === id ? { ...c, ...clientData } : c)),
      }));
    },
    [persist],
  );

  const deleteClient = useCallback(
    (id) => {
      persist((prev) => ({
        ...prev,
        clients: prev.clients.filter((c) => c.id !== id),
      }));
    },
    [persist],
  );

  const addProduct = useCallback(
    (productData) => {
      persist((prev) => ({
        ...prev,
        products: [...prev.products, { id: createId(), ...productData }],
      }));
    },
    [persist],
  );

  const updateProduct = useCallback(
    (id, productData) => {
      persist((prev) => ({
        ...prev,
        products: prev.products.map((p) => (p.id === id ? { ...p, ...productData } : p)),
      }));
    },
    [persist],
  );

  const deleteProduct = useCallback(
    (id) => {
      persist((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== id),
      }));
    },
    [persist],
  );

  const addSaleEvent = useCallback(
    (name, date, location) => {
      persist((prev) => ({
        ...prev,
        saleEvents: [...prev.saleEvents, { id: createId(), name, date, location }],
      }));
    },
    [persist],
  );

  const updateSupportInfo = useCallback(
    (supportInfo) => {
      persist((prev) => ({
        ...prev,
        supportInfo: { ...prev.supportInfo, ...supportInfo, updatedAt: new Date().toISOString() },
      }));
    },
    [persist],
  );

  const addLot = useCallback(
    (lotInput) => {
      const settlement = calculateSettlement(lotInput.weight, lotInput.pricePerKg);
      const lot = {
        id: createId(),
        ...lotInput,
        ...settlement,
        buyerStatus: PAYMENT_STATUS.UNPAID,
        vendorStatus: PAYMENT_STATUS.UNPAID,
        createdAt: new Date().toISOString(),
      };
      persist((prev) => ({
        ...prev,
        lots: [...prev.lots, lot],
      }));
      return lot;
    },
    [persist],
  );

  const addLotsBatch = useCallback(
    (inputs, meta = {}) => {
      const newLots = inputs.map((lotInput) => {
        const settlement = calculateSettlement(lotInput.weight, lotInput.pricePerKg);
        return {
          id: createId(),
          ...lotInput,
          ...settlement,
          buyerStatus: PAYMENT_STATUS.UNPAID,
          vendorStatus: PAYMENT_STATUS.UNPAID,
          createdAt: new Date().toISOString(),
        };
      });
      persist((prev) => ({
        ...prev,
        lots: [...prev.lots, ...newLots],
        salesUploads: meta.fileName
          ? [
              {
                id: createId(),
                fileName: meta.fileName,
                saleEventId: meta.saleEventId,
                rowCount: newLots.length,
                uploadedAt: new Date().toISOString(),
                uploadedBy: meta.uploadedBy ?? 'admin',
              },
              ...prev.salesUploads,
            ]
          : prev.salesUploads,
      }));
      return newLots.length;
    },
    [persist],
  );

  const markBuyerPaid = useCallback(
    (lotId) => {
      persist((prev) => ({
        ...prev,
        lots: prev.lots.map((l) =>
          l.id === lotId ? { ...l, buyerStatus: PAYMENT_STATUS.PAID } : l,
        ),
      }));
    },
    [persist],
  );

  const markVendorPaid = useCallback(
    (lotId) => {
      persist((prev) => ({
        ...prev,
        lots: prev.lots.map((l) =>
          l.id === lotId ? { ...l, vendorStatus: PAYMENT_STATUS.PAID } : l,
        ),
      }));
    },
    [persist],
  );

  const lookup = useMemo(
    () => ({
      clientById: Object.fromEntries(state.clients.map((c) => [c.id, c])),
      productById: Object.fromEntries(state.products.map((p) => [p.id, p])),
      saleEventById: Object.fromEntries(state.saleEvents.map((e) => [e.id, e])),
    }),
    [state.clients, state.products, state.saleEvents],
  );

  const value = useMemo(
    () => ({
      ...state,
      lookup,
      addClient,
      updateClient,
      deleteClient,
      addProduct,
      updateProduct,
      deleteProduct,
      addSaleEvent,
      updateSupportInfo,
      addLot,
      addLotsBatch,
      markBuyerPaid,
      markVendorPaid,
    }),
    [
      state,
      lookup,
      addClient,
      updateClient,
      deleteClient,
      addProduct,
      updateProduct,
      deleteProduct,
      addSaleEvent,
      updateSupportInfo,
      addLot,
      addLotsBatch,
      markBuyerPaid,
      markVendorPaid,
    ],
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
