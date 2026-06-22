export type HouseholdStatus = 'Verified' | 'Pending' | 'Inactive';

export interface Household {
  id: string;
  digitalAddress: string; // e.g. KMS-MDLZ-1287
  houseNumber: string;
  surname: string;
  headOfHousehold: string;
  phone: string;
  occupants: number;
  village: string;
  ward: string;
  municipality: string;
  area: string;
  lat: number;
  lng: number;
  status: HouseholdStatus;
  registeredOn: string; // ISO date
  photoUrl?: string;
}

export const municipality = 'Richards Bay Municipality';
export const area = 'Mandlazini Area';

// Base coordinates roughly centered on Richards Bay, KZN, used to scatter
// mock household pins around a plausible neighbourhood.
const BASE_LAT = -28.7456;
const BASE_LNG = 32.0685;

function jitter(seed: number) {
  // deterministic pseudo-random offset so pins are stable across renders
  const x = Math.sin(seed * 999) * 10000;
  return x - Math.floor(x);
}

const surnames = [
  'Ndlovu', 'Mthembu', 'Dlamini', 'Zulu', 'Mkhize', 'Khumalo', 'Buthelezi',
  'Ngcobo', 'Cele', 'Shabalala', 'Mahlangu', 'Sithole', 'Gumede', 'Mbeki',
];
const firstNamesHead = [
  'Sabelo', 'Sipho', 'Thandiwe', 'Nomvula', 'Bongani', 'Zanele', 'Mandla',
  'Lindiwe', 'Thabo', 'Ayanda', 'Nkosana', 'Precious', 'Sizwe', 'Busisiwe',
];
const villages = ['Mandlazini Area', 'eSikhaleni', 'Nseleni', 'Felixton', 'Brackenham'];
const statuses: HouseholdStatus[] = ['Verified', 'Verified', 'Verified', 'Pending', 'Inactive'];

function pad(n: number) {
  return String(n).padStart(4, '0');
}

function makeHousehold(i: number): Household {
  const houseNumber = String(1000 + i);
  const surname = surnames[i % surnames.length];
  const head = `${firstNamesHead[i % firstNamesHead.length]} ${surname}`;
  const village = villages[i % villages.length];
  const status = statuses[i % statuses.length];
  const latOff = (jitter(i) - 0.5) * 0.02;
  const lngOff = (jitter(i + 0.5) - 0.5) * 0.02;
  return {
    id: `h-${i}`,
    digitalAddress: `KMS-MDLZ-${houseNumber}`,
    houseNumber,
    surname,
    headOfHousehold: head,
    phone: `082 ${400 + (i % 599)} ${1000 + i * 7 % 9000}`,
    occupants: 2 + (i % 6),
    village,
    ward: String(12 + (i % 10)),
    municipality,
    area,
    lat: BASE_LAT + latOff,
    lng: BASE_LNG + lngOff,
    status,
    registeredOn: new Date(2026, 0 + (i % 6), 1 + (i % 27)).toISOString(),
  };
}

export const households: Household[] = Array.from({ length: 36 }, (_, i) => makeHousehold(i));

// Feature the two households shown in the reference design so the demo
// data matches the brief exactly.
households[0] = {
  ...households[0],
  digitalAddress: 'KMS-MDLZ-1287',
  houseNumber: '1287',
  surname: 'Ndlovu',
  headOfHousehold: 'Sabelo Ndlovu',
  phone: '082 456 7890',
  occupants: 5,
  village: 'Mandlazini Area',
  ward: '18',
  lat: -28.7456,
  lng: 32.0685,
  status: 'Verified',
};

households[1] = {
  ...households[1],
  digitalAddress: 'KMS-MDLZ-0942',
  houseNumber: '942',
  surname: 'Mthembu',
  headOfHousehold: 'Sipho Mthembu',
  village: 'Mandlazini Area',
  status: 'Verified',
};

export const stats = {
  totalHouses: 2356,
  verifiedHouses: 2087,
  pendingHouses: 132,
  totalResidents: 10842,
};

export const housesOverTime = [
  { month: 'Jan', value: 1450 },
  { month: 'Feb', value: 1620 },
  { month: 'Mar', value: 1780 },
  { month: 'Apr', value: 1950 },
  { month: 'May', value: 2180 },
  { month: 'Jun', value: 2356 },
];

export const housesByStatus = [
  { label: 'Verified', value: 2087, color: '#0E7C4A' },
  { label: 'Pending', value: 132, color: '#E8A23B' },
  { label: 'Inactive', value: 137, color: '#C8553D' },
];

export function findHousehold(id: string): Household | undefined {
  return households.find((h) => h.id === id);
}

export function searchHouseholds(query: string): Household[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return households.filter(
    (h) =>
      h.surname.toLowerCase().includes(q) ||
      h.headOfHousehold.toLowerCase().includes(q) ||
      h.houseNumber.includes(q) ||
      h.digitalAddress.toLowerCase().includes(q) ||
      h.village.toLowerCase().includes(q)
  );
}
