// Mock data for RVM Ecosystem

export type RVMRole = 'user' | 'isp' | 'institution' | 'admin';

export interface RVMProfile {
  id: string;
  full_name: string;
  role: RVMRole;
  points: number;
  balance_cash: number;
}

export interface RVMMachine {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline' | 'error' | 'full';
  fill_level_plastic: number;
  fill_level_can: number;
  capacity_plastic: number;
  capacity_can: number;
  isp_id: string;
  institution_id: string;
}

export interface RVMTransaction {
  id: string;
  user_id: string;
  machine_id: string;
  item_type: 'plastic' | 'can';
  points_earned: number;
  cash_value: number;
  timestamp: string;
}

export const mockRvmProfiles: RVMProfile[] = [
  { id: 'u1', full_name: 'John Doe', role: 'user', points: 1250, balance_cash: 12.50 },
  { id: 'i1', full_name: 'Green Corp (ISP)', role: 'isp', points: 0, balance_cash: 5000.00 },
  { id: 's1', full_name: 'City University', role: 'institution', points: 0, balance_cash: 0 },
  { id: 'a1', full_name: 'WECO Master Admin', role: 'admin', points: 0, balance_cash: 0 },
];

export const mockRvmMachines: RVMMachine[] = [
  {
    id: 'm1',
    name: 'SmartRVM-001',
    location: 'University Cafeteria',
    status: 'online',
    fill_level_plastic: 45,
    fill_level_can: 20,
    capacity_plastic: 1000,
    capacity_can: 500,
    isp_id: 'i1',
    institution_id: 's1',
  },
  {
    id: 'm2',
    name: 'SmartRVM-002',
    location: 'Main Library Entrance',
    status: 'full',
    fill_level_plastic: 98,
    fill_level_can: 10,
    capacity_plastic: 1000,
    capacity_can: 500,
    isp_id: 'i1',
    institution_id: 's1',
  },
  {
    id: 'm3',
    name: 'SmartRVM-003',
    location: 'Sports Complex',
    status: 'error',
    fill_level_plastic: 10,
    fill_level_can: 5,
    capacity_plastic: 1000,
    capacity_can: 500,
    isp_id: 'i1',
    institution_id: 's1',
  },
];

export const mockRvmTransactions: RVMTransaction[] = [
  {
    id: 't1',
    user_id: 'u1',
    machine_id: 'm1',
    item_type: 'plastic',
    points_earned: 10,
    cash_value: 0.10,
    timestamp: new Date().toISOString(),
  },
  {
    id: 't2',
    user_id: 'u1',
    machine_id: 'm1',
    item_type: 'can',
    points_earned: 15,
    cash_value: 0.15,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
  },
];
