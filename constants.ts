
import { TeamMember, ShiftInfo } from './types.ts';

export const SHIFTS: Record<string, ShiftInfo> = {
  PAGI: {
    id: 'PAGI',
    name: 'Shift 1 (Pagi)',
    timeRange: '07:00 - 15:00',
    breakWindow: '09:00 - 14:00'
  },
  SIANG: {
    id: 'SIANG',
    name: 'Shift 2 (Siang)',
    timeRange: '15:00 - 23:00',
    breakWindow: '17:00 - 22:00'
  },
  MALAM: {
    id: 'MALAM',
    name: 'Shift 3 (Malam)',
    timeRange: '23:00 - 07:00',
    breakWindow: '01:00 - 06:00'
  },
  LIBUR: {
    id: 'LIBUR',
    name: 'Libur',
    timeRange: 'Off',
    breakWindow: 'None'
  }
};

export const DAILY_ROLES = [
  "CC 9 - Jabalinus",
  "RTC 1 ALL IN PLUS MANGGIS",
  "RTC 2 ALL IN PLUS MANGGIS",
  "RTC 1 ALL IN PLUS SANGGARAN",
  "RTC 1 REO (SCU)",
  "RTC 1 AMPENAN (SCU)",
  "RTC 3 JABALINUS MIX QI",
  "BACKUP",
  "TIDAK HADIR"
];

/**
 * Daftar Hari Libur Nasional & Internasional 2026
 */
export const PUBLIC_HOLIDAYS: Record<string, string> = {
  '2026-01-01': 'New Year\'s Day (Tahun Baru)',
  '2026-01-29': 'Lunar New Year (Tahun Baru Imlek 2577)',
  '2026-02-15': 'Isra Mi\'raj Nabi Muhammad SAW',
  '2026-03-20': 'Hari Suci Nyepi (Tahun Baru Saka 1948)',
  '2026-03-21': 'Hari Raya Idul Fitri 1447 H',
  '2026-03-22': 'Hari Raya Idul Fitri 1447 H',
  '2026-04-03': 'Good Friday (Wafat Yesus Kristus)',
  '2026-04-05': 'Easter Sunday (Hari Paskah)',
  '2026-05-01': 'International Labour Day (Hari Buruh)',
  '2026-05-14': 'Ascension Day (Kenaikan Yesus Kristus)',
  '2026-05-31': 'Hari Raya Waisak 2570 BE',
  '2026-06-01': 'Hari Lahir Pancasila',
  '2026-06-27': 'Hari Raya Idul Adha 1447 H',
  '2026-07-17': 'Islamic New Year (Tahun Baru Islam 1448 H)',
  '2026-08-17': 'Independence Day (Hari Kemerdekaan RI)',
  '2026-09-25': 'Maulid Nabi Muhammad SAW',
  '2026-12-25': 'Christmas Day (Hari Raya Natal)',
};

export const TEAM_MEMBERS: TeamMember[] = [
  { 
    id: 'admin-0', 
    name: 'Administrator', 
    fullName: 'System Administrator',
    nik: 'ADMIN-001',
    dob: '1990-01-01',
    joinDate: '2023-01-01',
    username: 'admin', 
    password: 'password123', 
    position: 'System Admin', 
    role: 'ADMIN', 
    offset: 0,
    leaveQuota: 0,
    unit: 'MANAGEMENT'
  },
  { 
    id: '1', 
    name: 'Lian', 
    fullName: 'Lian Sholahudin S.Kom',
    nik: 'RTC-26001',
    dob: '1995-05-12',
    joinDate: '2023-06-15',
    username: 'lian_sh', 
    password: 'password123', 
    position: 'CC 9 - Jabalinus', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'CC'
  },
  { 
    id: '2', 
    name: 'HomSyah', 
    fullName: 'HomSyah SekarSari Putri',
    nik: 'RTC-26002',
    dob: '1998-02-20',
    joinDate: '2024-01-10',
    username: 'homsyah_ss', 
    password: 'password123', 
    position: 'RTC 1 ALL IN PLUS MANGGIS', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'RTC'
  },
  { 
    id: '3', 
    name: 'Calvin', 
    fullName: 'Calvin PraSetyo Utama',
    nik: 'RTC-26003',
    dob: '1997-11-05',
    joinDate: '2023-08-20',
    username: 'calvin_ps', 
    password: 'password123', 
    position: 'RTC 2 ALL IN PLUS MANGGIS', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'RTC'
  },
  { 
    id: '4', 
    name: 'Nutfi', 
    fullName: 'Nutfi Winarko Pratama',
    nik: 'RTC-26004',
    dob: '1996-07-25',
    joinDate: '2023-09-01',
    username: 'nutfi_w', 
    password: 'password123', 
    position: 'RTC 1 ALL IN PLUS SANGGARAN', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'RTC'
  },
  { 
    id: '5', 
    name: 'Rizki', 
    fullName: 'Mohammad Rizki Alamsyah',
    nik: 'RTC-26005',
    dob: '1999-12-30',
    joinDate: '2024-02-15',
    username: 'rizki_m', 
    password: 'password123', 
    position: 'RTC 1 REO (SCU)', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'RTC'
  },
  { 
    id: '6', 
    name: 'Syamsudin', 
    fullName: 'SyamSudin USman Bunga',
    nik: 'RTC-26006',
    dob: '1994-03-18',
    joinDate: '2023-05-10',
    username: 'syamsudin_ub', 
    password: 'password123', 
    position: 'RTC 1 AMPENAN (SCU)', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'RTC'
  },
  { 
    id: '7', 
    name: 'Gadis', 
    fullName: 'Gadis Faradipa Putri Melati',
    nik: 'RTC-26007',
    dob: '2000-08-08',
    joinDate: '2024-03-01',
    username: 'gadis_fp', 
    password: 'password123', 
    position: 'RTC 3 JABALINUS MIX QI', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'RTC'
  },
  { 
    id: '8', 
    name: 'Randy', 
    fullName: 'Randy Wijaya Kusuma',
    nik: 'BCK-26008',
    dob: '1996-01-15',
    joinDate: '2024-01-20',
    username: 'randy_w', 
    password: 'password123', 
    position: 'BACKUP', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'SUPPORT'
  },
  { 
    id: '9', 
    name: 'Syakira', 
    fullName: 'Syakira Nur Ramadhania',
    nik: 'BCK-26009',
    dob: '2001-10-10',
    joinDate: '2024-04-15',
    username: 'syakira_nr', 
    password: 'password123', 
    position: 'BACKUP', 
    role: 'USER', 
    offset: 0,
    leaveQuota: 12,
    unit: 'SUPPORT'
  },
];

export const ROTATION_CYCLE = ['PAGI', 'PAGI', 'SIANG', 'SIANG', 'MALAM', 'MALAM', 'LIBUR', 'LIBUR'];

export const REFERENCE_DATE = '2026-02-05';
