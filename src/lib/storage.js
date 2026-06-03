import { STORAGE_KEY } from './constants';
import { defaultSupportInfo } from './migrate';

const emptyState = () => ({
  clients: [],
  products: [],
  saleEvents: [],
  lots: [],
  supportInfo: defaultSupportInfo(),
  salesUploads: [],
});

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function createId() {
  return crypto.randomUUID();
}

export { emptyState };
