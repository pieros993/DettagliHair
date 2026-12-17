export default {
  app: {
    name: 'Dettagli Hair Studio',
    tagline: 'Il tuo stile, sempre',
    logo: '✂',
    logoUri: null,
    social: '',
    email: '',
    phone: '',
    address: '',
    website: '',
    privacyUrl: '',
    termsUrl: '',
  },

  supabase: {
    url: 'https://zdolauvtnziqodvaxzcd.supabase.co',
    anonKey: 'sb_publishable_mYLX79VABr4t7kOkyjzTKQ_yU1ZvUwy',
  },

  theme: {
    primary: '#111111',
    primaryText: '#FFFFFF',
    accent: '#D71920',
    background: '#FAFAFA',
    surface: '#FFFFFF',
    border: '#EEEEEE',
    adminBackground: '#111111',
    adminSurface: '#1A1A1A',
    adminSurface2: '#292929',
    adminText: '#FFFFFF',
    adminTextMuted: '#A0A0A0',
    success: '#168A50',
    error: '#D71920',
    warning: '#D97706',
  },

  features: {
    calendarExport: true,
    pushNotifications: true,
    socialCardGenerator: true,
    guestBooking: true,
    multiLocation: false,
  },

  booking: {
    slotIntervalMinutes: 30,
    maxDaysAhead: 30,
    cancellationHours: 0,
    reminderMinutes: [60, 15],
  },

  expo: {
    projectId: 'a6724cb3-856d-4123-a9a7-63e8d0b9e730',
    notificationColor: '#111111',
  },
};
