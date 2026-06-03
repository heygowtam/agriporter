export const defaultSupportInfo = () => ({
  agencyName: 'Agriporter Agency',
  supportEmail: 'support@agriporter.local',
  supportPhone: '1800 000 000',
  businessHours: 'Mon–Fri 8:00am – 5:00pm',
  helpText:
    'For settlement queries, lot corrections, or payment issues, contact the agency desk during business hours.',
  emergencyContact: 'After hours: 0400 000 000',
});

export function migrateState(state) {
  if (!state) return state;

  return {
    ...state,
    supportInfo: { ...defaultSupportInfo(), ...state.supportInfo },
    salesUploads: state.salesUploads ?? [],
    clients: (state.clients ?? []).map((c) => ({
      email: '',
      phone: '',
      address: '',
      notes: '',
      ...c,
    })),
    products: (state.products ?? []).map((p) => ({
      description: '',
      category: '',
      ...p,
    })),
  };
}
