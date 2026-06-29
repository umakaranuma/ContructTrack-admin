/**
 * Mock data for UI development — replaces real API responses.
 * Remove / bypass once backend is ready.
 */

export const MOCK_TENANTS = [
  { id: 't1', company: 'Akura Constructions', owner: 'Kasun Perera', email: 'kasun@akura.lk', package: 'Pro', package_color: 'blue', status: 'active', sites: 8, managers: 12, registered: '2024-01-15', last_active: '2025-06-28', mrr: 14900 },
  { id: 't2', company: 'Nishan Builders', owner: 'Nishan Silva', email: 'nishan@builders.lk', package: 'Lite', package_color: 'gray', status: 'trial', sites: 2, managers: 3, registered: '2025-05-20', last_active: '2025-06-27', mrr: 0 },
  { id: 't3', company: 'Colombo Roads Ltd', owner: 'Amara Fernando', email: 'amara@crl.lk', package: 'Enterprise', package_color: 'gold', status: 'active', sites: 24, managers: 41, registered: '2023-08-10', last_active: '2025-06-29', mrr: 49900 },
  { id: 't4', company: 'Kandy Homes', owner: 'Ruwan Jayawardena', email: 'ruwan@kandyhomes.lk', package: 'Pro', package_color: 'blue', status: 'suspended', sites: 5, managers: 7, registered: '2024-03-01', last_active: '2025-05-10', mrr: 14900 },
  { id: 't5', company: 'SL Infrastructure', owner: 'Dilshan Raj', email: 'dilshan@sli.lk', package: 'Enterprise', package_color: 'gold', status: 'active', sites: 18, managers: 30, registered: '2023-11-22', last_active: '2025-06-28', mrr: 49900 },
  { id: 't6', company: 'Galle Marine Works', owner: 'Priya Weerasinghe', email: 'priya@gmw.lk', package: 'Lite', package_color: 'gray', status: 'expired', sites: 1, managers: 2, registered: '2024-07-05', last_active: '2025-03-20', mrr: 4900 },
  { id: 't7', company: 'Nuwara Eliya Dev', owner: 'Suresh Kumar', email: 'suresh@ned.lk', package: 'Pro', package_color: 'blue', status: 'active', sites: 6, managers: 9, registered: '2024-09-14', last_active: '2025-06-25', mrr: 14900 },
  { id: 't8', company: 'Metro Housing', owner: 'Tharaka Bandara', email: 'tharaka@metro.lk', package: 'Lite', package_color: 'gray', status: 'trial', sites: 3, managers: 4, registered: '2025-06-01', last_active: '2025-06-28', mrr: 0 },
]

export const MOCK_KPIs = {
  active_tenants: 142,
  mrr: 3_847_200,
  new_signups_month: 18,
  trial_accounts: 23,
  churned_month: 4,
  total_mobile_users: 1_847,
}

export const MOCK_MRR_TREND = [
  { month: 'Jul 24', mrr: 2100000 },
  { month: 'Aug 24', mrr: 2350000 },
  { month: 'Sep 24', mrr: 2480000 },
  { month: 'Oct 24', mrr: 2700000 },
  { month: 'Nov 24', mrr: 2900000 },
  { month: 'Dec 24', mrr: 3050000 },
  { month: 'Jan 25', mrr: 3100000 },
  { month: 'Feb 25', mrr: 3280000 },
  { month: 'Mar 25', mrr: 3410000 },
  { month: 'Apr 25', mrr: 3550000 },
  { month: 'May 25', mrr: 3700000 },
  { month: 'Jun 25', mrr: 3847200 },
]

export const MOCK_PKG_DIST = [
  { name: 'Lite',       value: 58, color: '#7A8BA0' },
  { name: 'Pro',        value: 63, color: '#C9A84C' },
  { name: 'Enterprise', value: 21, color: '#F0C96B' },
]

export const MOCK_EXPIRING = [
  { id: 'e1', company: 'Kandy Homes', package: 'Pro', expires: '2025-07-02', mrr: 14900 },
  { id: 'e2', company: 'Galle Marine Works', package: 'Lite', expires: '2025-07-03', mrr: 4900 },
  { id: 'e3', company: 'West Coast Builds', package: 'Enterprise', expires: '2025-07-05', mrr: 49900 },
]

export const MOCK_HEALTH = [
  { label: 'API',         status: 'online',   detail: '99.9% uptime' },
  { label: 'Storage',     status: 'online',   detail: '62% used' },
  { label: 'Queue Depth', status: 'degraded', detail: '847 pending' },
  { label: 'Webhooks',    status: 'online',   detail: '2 failed' },
]

export const MOCK_PAYMENTS = [
  { id: 'p1', tenant: 'Akura Constructions', amount: 14900, method: 'PayHere', status: 'paid', date: '2025-06-01', ref: 'PH-20250601-001' },
  { id: 'p2', tenant: 'Colombo Roads Ltd', amount: 49900, method: 'Bank Transfer', status: 'paid', date: '2025-06-01', ref: 'BT-20250601-002' },
  { id: 'p3', tenant: 'SL Infrastructure', amount: 49900, method: 'Webxpay', status: 'failed', date: '2025-06-05', ref: 'WX-20250605-003' },
  { id: 'p4', tenant: 'Nishan Builders', amount: 4900, method: 'PayHere', status: 'pending', date: '2025-06-10', ref: 'PH-20250610-004' },
  { id: 'p5', tenant: 'Metro Housing', amount: 14900, method: 'Bank Transfer', status: 'paid', date: '2025-06-15', ref: 'BT-20250615-005' },
]

export const MOCK_DAU = Array.from({ length: 30 }, (_, i) => ({
  date: `Jun ${i + 1}`,
  users: Math.floor(Math.random() * 400 + 800),
}))

export const MOCK_DAILY_LOGS = Array.from({ length: 30 }, (_, i) => ({
  date: `Jun ${i + 1}`,
  logs: Math.floor(Math.random() * 1200 + 2000),
}))

export const MOCK_DAILY_PHOTOS = Array.from({ length: 30 }, (_, i) => ({
  date: `Jun ${i + 1}`,
  photos: Math.floor(Math.random() * 800 + 500),
}))

export const MOCK_FEATURE_ADOPTION = [
  { feature: 'Daily Logs',     pct: 94 },
  { feature: 'Photo Upload',   pct: 87 },
  { feature: 'Worker Tracker', pct: 71 },
  { feature: 'Material Req.',  pct: 63 },
  { feature: 'Progress Reports',pct: 55 },
  { feature: 'WhatsApp Alerts',pct: 48 },
  { feature: 'API Access',     pct: 22 },
]

export const MOCK_COHORT = [
  { month: 'Jan 25', d30: 82, d60: 74, d90: 68 },
  { month: 'Feb 25', d30: 79, d60: 70, d90: 64 },
  { month: 'Mar 25', d30: 85, d60: 76, d90: null },
  { month: 'Apr 25', d30: 88, d60: 81, d90: null },
  { month: 'May 25', d30: 91, d60: null, d90: null },
  { month: 'Jun 25', d30: 87, d60: null, d90: null },
]

export const MOCK_CHURN = [
  { id: 'c1', company: 'Old Builders Ltd', package: 'Pro', duration: '8 months', reason: 'Cost', date: '2025-05-31' },
  { id: 'c2', company: 'Hill Top Dev', package: 'Lite', duration: '3 months', reason: 'Missing features', date: '2025-05-15' },
  { id: 'c3', company: 'Eastern Roads', package: 'Enterprise', duration: '14 months', reason: 'Business closure', date: '2025-04-30' },
  { id: 'c4', company: 'Mini Const.', package: 'Lite', duration: '2 months', reason: 'Price', date: '2025-06-10' },
]

// Sri Lanka districts with approximate SVG coordinates (cx/cy in a 300x400 viewBox)
export const MOCK_DISTRICTS = [
  { name: 'Colombo',     cx: 90,  cy: 230, sites: 42 },
  { name: 'Gampaha',     cx: 95,  cy: 215, sites: 28 },
  { name: 'Kalutara',    cx: 85,  cy: 250, sites: 16 },
  { name: 'Kandy',       cx: 135, cy: 195, sites: 22 },
  { name: 'Matale',      cx: 140, cy: 175, sites: 10 },
  { name: 'Nuwara Eliya',cx: 148, cy: 215, sites: 7  },
  { name: 'Galle',       cx: 100, cy: 285, sites: 14 },
  { name: 'Matara',      cx: 115, cy: 300, sites: 9  },
  { name: 'Hambantota',  cx: 150, cy: 310, sites: 5  },
  { name: 'Jaffna',      cx: 140, cy: 35,  sites: 8  },
  { name: 'Mannar',      cx: 100, cy: 85,  sites: 3  },
  { name: 'Vavuniya',    cx: 140, cy: 105, sites: 4  },
  { name: 'Anuradhapura',cx: 130, cy: 130, sites: 11 },
  { name: 'Polonnaruwa', cx: 165, cy: 155, sites: 6  },
  { name: 'Badulla',     cx: 170, cy: 230, sites: 8  },
  { name: 'Ampara',      cx: 195, cy: 220, sites: 5  },
  { name: 'Trincomalee', cx: 185, cy: 135, sites: 7  },
  { name: 'Batticaloa',  cx: 200, cy: 185, sites: 6  },
  { name: 'Kurunegala',  cx: 115, cy: 175, sites: 18 },
  { name: 'Puttalam',    cx: 90,  cy: 140, sites: 9  },
  { name: 'Ratnapura',   cx: 120, cy: 258, sites: 7  },
  { name: 'Kegalle',     cx: 108, cy: 222, sites: 8  },
]

export const MOCK_ADMIN_USERS = [
  { id: 'a1', name: 'Thilini Ranasinghe', email: 'thilini@constructtrack.lk', role: 'super_admin', last_login: '2025-06-29 09:14', status: 'active' },
  { id: 'a2', name: 'Malith Gunasekara', email: 'malith@constructtrack.lk', role: 'support', last_login: '2025-06-28 17:32', status: 'active' },
  { id: 'a3', name: 'Sachini De Silva', email: 'sachini@constructtrack.lk', role: 'finance', last_login: '2025-06-27 11:05', status: 'active' },
  { id: 'a4', name: 'Roshan Kumara', email: 'roshan@constructtrack.lk', role: 'support', last_login: '2025-06-20 08:50', status: 'inactive' },
]

export const MOCK_AUDIT_LOG = [
  { id: 'au1', ts: '2025-06-29 09:22:14', admin: 'thilini@constructtrack.lk', action: 'TENANT_SUSPEND', target: 'Kandy Homes (t4)', ip: '203.94.12.5', detail: 'Reason: Non-payment' },
  { id: 'au2', ts: '2025-06-29 09:10:02', admin: 'malith@constructtrack.lk', action: 'PAYMENT_MANUAL', target: 'Colombo Roads Ltd (t3)', ip: '203.94.12.8', detail: 'Bank ref: BT-2025-0629, LKR 49,900' },
  { id: 'au3', ts: '2025-06-28 17:45:33', admin: 'sachini@constructtrack.lk', action: 'PACKAGE_CHANGE', target: 'Akura Constructions (t1)', ip: '10.0.0.4', detail: 'Lite → Pro' },
  { id: 'au4', ts: '2025-06-28 15:30:11', admin: 'thilini@constructtrack.lk', action: 'TRIAL_EXTEND', target: 'Nishan Builders (t2)', ip: '203.94.12.5', detail: '+14 days' },
  { id: 'au5', ts: '2025-06-27 11:12:07', admin: 'malith@constructtrack.lk', action: 'TENANT_REACTIVATE', target: 'SL Infrastructure (t5)', ip: '203.94.12.8', detail: '' },
  { id: 'au6', ts: '2025-06-26 09:00:55', admin: 'thilini@constructtrack.lk', action: 'ADMIN_CREATE', target: 'roshan@constructtrack.lk', ip: '203.94.12.5', detail: 'Role: support' },
]

export const MOCK_MOBILE_USERS = [
  { id: 'u1', name: 'Nuwan Bandara', email: 'nuwan@akura.lk', phone: '+94771234567', ref_code: 'MGR-A1B2', nic: '901234567V', registered: '2024-02-10', tenants: 1, last_active: '2025-06-29', status: 'active' },
  { id: 'u2', name: 'Chaminda Senanayake', email: 'chaminda@crl.lk', phone: '+94712345678', ref_code: 'MGR-C3D4', nic: '850101234V', registered: '2023-09-01', tenants: 2, last_active: '2025-06-28', status: 'active' },
  { id: 'u3', name: 'Isuru Wickramasinghe', email: 'isuru@gmail.com', phone: '+94723456789', ref_code: 'MGR-E5F6', nic: '920304567V', registered: '2025-03-15', tenants: 1, last_active: '2025-05-10', status: 'suspended' },
  { id: 'u4', name: 'Sanjaya Perera', email: 'sanjaya@metro.lk', phone: '+94734567890', ref_code: 'MGR-G7H8', nic: '880706789V', registered: '2025-05-28', tenants: 1, last_active: '2025-06-27', status: 'active' },
]

export const MOCK_PACKAGES = [
  {
    id: 'pkg1', name: 'Lite', price: 4900, currency: 'LKR',
    max_sites: 2, max_managers: 3, max_storage_gb: 5,
    features: { daily_logs: true, photo_upload: true, worker_tracking: false, material_requests: false, progress_reports: false, whatsapp_alerts: false, api_access: false, custom_branding: false },
    active_tenants: 58,
  },
  {
    id: 'pkg2', name: 'Pro', price: 14900, currency: 'LKR',
    max_sites: 10, max_managers: 15, max_storage_gb: 50,
    features: { daily_logs: true, photo_upload: true, worker_tracking: true, material_requests: true, progress_reports: true, whatsapp_alerts: false, api_access: false, custom_branding: false },
    active_tenants: 63,
  },
  {
    id: 'pkg3', name: 'Enterprise', price: 49900, currency: 'LKR',
    max_sites: 999, max_managers: 999, max_storage_gb: 500,
    features: { daily_logs: true, photo_upload: true, worker_tracking: true, material_requests: true, progress_reports: true, whatsapp_alerts: true, api_access: true, custom_branding: true },
    active_tenants: 21,
  },
]

export const MOCK_TENANT_DETAIL = {
  id: 't1',
  company: 'Akura Constructions',
  owner_name: 'Kasun Perera',
  owner_email: 'kasun@akura.lk',
  owner_phone: '+94771234567',
  address: 'No. 12, Bauddhaloka Mawatha, Colombo 07',
  package: 'Pro',
  package_id: 'pkg2',
  status: 'active',
  registered: '2024-01-15',
  last_login: '2025-06-28 18:42',
  subscription_start: '2025-06-01',
  subscription_end: '2025-07-01',
  trial_end: null,
  mrr: 14900,
  sites_used: 8,
  sites_max: 10,
  managers_used: 12,
  managers_max: 15,
  storage_used_gb: 18.4,
  storage_max_gb: 50,
  api_calls_month: 14220,
  api_calls_max: 50000,
}
