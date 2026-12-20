export interface Room {
  id: string;
  roomNumber: string;
  type: 'Single' | '1BHK';
  rentAmount: number;
  status: 'Occupied' | 'Vacant' | 'Maintenance';
  tenant?: {
    id: string;
    name: string;
    phone: string;
    email: string;
    leaseStart: string;
    leaseEnd: string;
    securityDeposit: number;
  };
}

export interface Payment {
  id: string;
  roomId: string;
  roomNumber: string;
  tenantName: string;
  amount: number;
  month: string; // e.g. "2026-03"
  status: 'Paid' | 'Pending' | 'Overdue';
  paymentDate?: string;
  paymentMethod?: 'UPI' | 'Bank Transfer' | 'Cash';
  receiptNumber?: string;
}

export interface MaintenanceRequest {
  id: string;
  roomId: string;
  roomNumber: string;
  tenantName: string;
  issue: string;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
}

export interface Expense {
  id: string;
  category: 'Utilities' | 'Maintenance' | 'Property Tax' | 'Cleaning' | 'Other';
  description: string;
  amount: number;
  date: string;
}
