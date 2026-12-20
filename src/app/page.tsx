'use client';

import React, { useState } from 'react';
import {
  Building2,
  Users,
  CreditCard,
  Wrench,
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  Plus,
  Search,
  FileText,
  Phone,
  Mail,
  Calendar,
  Shield,
  Home,
  Check,
  X,
} from 'lucide-react';
import { Room, Payment, MaintenanceRequest } from '@/types';
import { INITIAL_ROOMS, INITIAL_PAYMENTS } from '@/data/mockData';

export default function RentManagerDashboard() {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [payments, setPayments] = useState<Payment[]>(INITIAL_PAYMENTS);
  const [activeTab, setActiveTab] = useState<'overview' | 'rooms' | 'payments' | 'maintenance'>('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'All' | 'Single' | '1BHK'>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');

  // Modal states
  const [selectedRoomForTenant, setSelectedRoomForTenant] = useState<Room | null>(null);
  const [newTenantName, setNewTenantName] = useState('');
  const [newTenantPhone, setNewTenantPhone] = useState('');
  const [newTenantEmail, setNewTenantEmail] = useState('');

  // Payment Modal
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  // Computed metrics
  const totalUnits = rooms.length;
  const occupiedUnits = rooms.filter((r) => r.status === 'Occupied').length;
  const vacantUnits = rooms.filter((r) => r.status === 'Vacant').length;
  const maintenanceUnits = rooms.filter((r) => r.status === 'Maintenance').length;

  const occupancyRate = Math.round((occupiedUnits / totalUnits) * 100);

  const totalExpectedRevenue = rooms.reduce((acc, r) => acc + r.rentAmount, 0);
  const totalCollectedRevenue = payments
    .filter((p) => p.status === 'Paid')
    .reduce((acc, p) => acc + p.amount, 0);
  const totalPendingRevenue = payments
    .filter((p) => p.status === 'Pending' || p.status === 'Overdue')
    .reduce((acc, p) => acc + p.amount, 0);

  // Handle Assign Tenant
  const handleAssignTenant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoomForTenant) return;

    const updatedRooms = rooms.map((r) => {
      if (r.id === selectedRoomForTenant.id) {
        return {
          ...r,
          status: 'Occupied' as const,
          tenant: {
            id: `t-${Date.now()}`,
            name: newTenantName,
            phone: newTenantPhone,
            email: newTenantEmail,
            leaseStart: new Date().toISOString().split('T')[0],
            leaseEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            securityDeposit: r.rentAmount * 2,
          },
        };
      }
      return r;
    });

    // Add corresponding payment for March 2026
    const newPayment: Payment = {
      id: `p-${Date.now()}`,
      roomId: selectedRoomForTenant.id,
      roomNumber: selectedRoomForTenant.roomNumber,
      tenantName: newTenantName,
      amount: selectedRoomForTenant.rentAmount,
      month: '2026-03',
      status: 'Pending',
    };

    setRooms(updatedRooms);
    setPayments([newPayment, ...payments]);
    setSelectedRoomForTenant(null);
    setNewTenantName('');
    setNewTenantPhone('');
    setNewTenantEmail('');
  };

  // Handle Vacate Room
  const handleVacateRoom = (roomId: string) => {
    if (!confirm('Are you sure you want to mark this room as vacant? Current lease will be closed.')) return;
    setRooms(
      rooms.map((r) => (r.id === roomId ? { ...r, status: 'Vacant', tenant: undefined } : r))
    );
  };

  // Mark Payment Paid
  const handleMarkPaid = (paymentId: string) => {
    setPayments(
      payments.map((p) =>
        p.id === paymentId
          ? {
              ...p,
              status: 'Paid',
              paymentDate: new Date().toISOString().split('T')[0],
              paymentMethod: 'UPI',
              receiptNumber: `REC-2026-${Math.floor(100 + Math.random() * 900)}`,
            }
          : p
      )
    );
  };

  const filteredRooms = rooms.filter((r) => {
    const matchesSearch =
      r.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.tenant?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'All' || r.type === filterType;
    const matchesStatus = filterStatus === 'All' || r.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-30 px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="bg-emerald-600 p-2.5 rounded-xl shadow-md text-white flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Harmony Heights <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/30">Pro Manager</span>
            </h1>
            <p className="text-xs text-slate-400">12 Units Property Management System (9 Singles & 3 1BHKs)</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden md:flex items-center bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2"></span>
            Live Revenue Portal • ₹53,700 Potential / mo
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-9 h-9 rounded-full bg-indigo-600 font-bold flex items-center justify-center text-sm shadow">
              AD
            </div>
            <div className="hidden sm:block text-left text-xs">
              <p className="font-semibold text-white">Admin Owner</p>
              <p className="text-slate-400">Superadmin</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900/90 border-r border-slate-800 p-4 hidden md:flex flex-col justify-between">
          <nav className="space-y-1.5">
            <button
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'overview'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Dashboard & Metrics</span>
            </button>

            <button
              onClick={() => setActiveTab('rooms')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'rooms'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Units & Occupancy (12)</span>
            </button>

            <button
              onClick={() => setActiveTab('payments')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'payments'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Rent & Payments Ledger</span>
            </button>

            <button
              onClick={() => setActiveTab('maintenance')}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === 'maintenance'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>Maintenance & Repairs</span>
            </button>
          </nav>

          <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-800">
            <p className="text-xs font-semibold text-slate-300 mb-2">Property Breakdown</p>
            <div className="space-y-1 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>9x Single Rooms</span>
                <span className="text-emerald-400 font-medium">₹3,800/mo</span>
              </div>
              <div className="flex justify-between">
                <span>3x 1BHK Apartments</span>
                <span className="text-emerald-400 font-medium">₹6,500/mo</span>
              </div>
              <div className="border-t border-slate-700 pt-1 mt-1 flex justify-between font-bold text-slate-200">
                <span>Total Potential</span>
                <span className="text-emerald-400">₹53,700</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-950">
          {/* Mobile Tab Bar */}
          <div className="flex md:hidden space-x-2 mb-6 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap ${
                activeTab === 'overview' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('rooms')}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap ${
                activeTab === 'rooms' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              Units (12)
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap ${
                activeTab === 'payments' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              Payments
            </button>
            <button
              onClick={() => setActiveTab('maintenance')}
              className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap ${
                activeTab === 'maintenance' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400'
              }`}
            >
              Maintenance
            </button>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Welcome banner */}
              <div className="bg-gradient-to-r from-emerald-900/40 via-slate-900 to-slate-900 p-6 rounded-2xl border border-emerald-500/20 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">Property Financial & Occupancy Overview</h2>
                  <p className="text-sm text-slate-400">
                    Real-time monitoring for Harmony Heights (9 Single Rooms @ ₹3,800 + 3 1BHKs @ ₹6,500)
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('rooms')}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-emerald-600/30 transition-all flex items-center gap-2"
                >
                  <Home className="w-4 h-4" /> Manage Units Grid
                </button>
              </div>

              {/* KPI Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Occupancy Rate</span>
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-2xl font-bold text-white">{occupancyRate}%</h3>
                    <span className="text-xs text-emerald-400 font-semibold">{occupiedUnits} / {totalUnits} Occupied</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${occupancyRate}%` }}></div>
                  </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Monthly Collected</span>
                    <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
                      <DollarSign className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">₹{totalCollectedRevenue.toLocaleString('en-IN')}</h3>
                  <p className="text-xs text-slate-400 mt-2">
                    Expected Total: <span className="text-white font-medium">₹{totalExpectedRevenue.toLocaleString('en-IN')}</span>
                  </p>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Pending / Arrears</span>
                    <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
                      <Clock className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">₹{totalPendingRevenue.toLocaleString('en-IN')}</h3>
                  <p className="text-xs text-amber-400 mt-2 font-medium">
                    {payments.filter(p => p.status === 'Pending' || p.status === 'Overdue').length} Invoices Unpaid
                  </p>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Vacant & Maintenance</span>
                    <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
                      <Building2 className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{vacantUnits + maintenanceUnits} Units</h3>
                  <p className="text-xs text-slate-400 mt-2">
                    {vacantUnits} Vacant • {maintenanceUnits} Maintenance
                  </p>
                </div>
              </div>

              {/* Unit breakdown breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl shadow-lg">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-white">Recent Rent Transactions (March 2026)</h3>
                    <button
                      onClick={() => setActiveTab('payments')}
                      className="text-xs text-emerald-400 hover:underline font-medium"
                    >
                      View All Ledger →
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-300">
                      <thead className="bg-slate-800/60 text-xs uppercase text-slate-400 font-semibold">
                        <tr>
                          <th className="p-3 rounded-l-lg">Unit</th>
                          <th className="p-3">Tenant Name</th>
                          <th className="p-3">Amount</th>
                          <th className="p-3">Status</th>
                          <th className="p-3 rounded-r-lg text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800">
                        {payments.slice(0, 5).map((p) => (
                          <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                            <td className="p-3 font-bold text-white">Room {p.roomNumber}</td>
                            <td className="p-3">{p.tenantName}</td>
                            <td className="p-3 font-medium text-emerald-400">₹{p.amount.toLocaleString('en-IN')}</td>
                            <td className="p-3">
                              <span
                                className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                  p.status === 'Paid'
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                    : p.status === 'Pending'
                                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                                }`}
                              >
                                {p.status}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              {p.status !== 'Paid' ? (
                                <button
                                  onClick={() => handleMarkPaid(p.id)}
                                  className="bg-emerald-600/80 hover:bg-emerald-500 text-white px-3 py-1 rounded-lg text-xs font-medium transition"
                                >
                                  Mark Paid
                                </button>
                              ) : (
                                <span className="text-xs text-slate-500 font-medium">{p.receiptNumber}</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl shadow-lg flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white mb-3">Quick Property Summary</h3>
                    <div className="space-y-4 text-sm">
                      <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                        <p className="text-xs text-slate-400">Single Rooms (9 Total)</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-white font-bold">₹3,800 / month</span>
                          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                            {rooms.filter(r => r.type === 'Single' && r.status === 'Occupied').length}/9 Occupied
                          </span>
                        </div>
                      </div>

                      <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                        <p className="text-xs text-slate-400">1BHK Apartments (3 Total)</p>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-white font-bold">₹6,500 / month</span>
                          <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                            {rooms.filter(r => r.type === '1BHK' && r.status === 'Occupied').length}/3 Occupied
                          </span>
                        </div>
                      </div>

                      <div className="bg-emerald-950/40 p-4 rounded-xl border border-emerald-500/30">
                        <p className="text-xs text-emerald-300 font-semibold mb-1">💡 Automated Billing Notice</p>
                        <p className="text-xs text-slate-300">
                          Invoices automatically generate on the 1st of every month. UPI and bank transfers sync instantly with tenant ledger.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('rooms')}
                    className="mt-6 w-full bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-xl text-sm font-semibold transition border border-slate-700"
                  >
                    View All 12 Units
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ROOMS & OCCUPANCY */}
          {activeTab === 'rooms' && (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/80 p-6 rounded-2xl border border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-white">12-Unit Occupancy & Room Directory</h2>
                  <p className="text-sm text-slate-400">Manage tenants, leases, check-ins, and room status</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Search room or tenant..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <select
                    value={filterType}
                    onChange={(e: any) => setFilterType(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="All">All Types</option>
                    <option value="Single">Single Rooms (₹3,800)</option>
                    <option value="1BHK">1BHK Units (₹6,500)</option>
                  </select>

                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Vacant">Vacant</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              {/* Rooms Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredRooms.map((room) => (
                  <div
                    key={room.id}
                    className={`bg-slate-900/90 rounded-2xl border p-5 shadow-xl transition-all relative overflow-hidden flex flex-col justify-between ${
                      room.status === 'Occupied'
                        ? 'border-emerald-500/30 hover:border-emerald-500/60'
                        : room.status === 'Vacant'
                        ? 'border-blue-500/30 hover:border-blue-500/60'
                        : 'border-amber-500/30 hover:border-amber-500/60'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            {room.type} Room
                          </span>
                          <h3 className="text-2xl font-bold text-white">Room {room.roomNumber}</h3>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            room.status === 'Occupied'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : room.status === 'Vacant'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                              : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}
                        >
                          {room.status}
                        </span>
                      </div>

                      <div className="mb-4">
                        <span className="text-xs text-slate-400">Monthly Rent</span>
                        <p className="text-xl font-bold text-emerald-400">
                          ₹{room.rentAmount.toLocaleString('en-IN')}
                        </p>
                      </div>

                      {room.status === 'Occupied' && room.tenant ? (
                        <div className="bg-slate-800/60 p-3.5 rounded-xl space-y-2 border border-slate-700/50 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                              <Users className="w-3.5 h-3.5 text-emerald-400" /> {room.tenant.name}
                            </span>
                            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                              Active Lease
                            </span>
                          </div>
                          <div className="text-xs text-slate-400 space-y-1">
                            <p className="flex items-center gap-1.5">
                              <Phone className="w-3 h-3 text-slate-500" /> {room.tenant.phone}
                            </p>
                            <p className="flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 text-slate-500" /> Lease: {room.tenant.leaseStart} to {room.tenant.leaseEnd}
                            </p>
                          </div>
                        </div>
                      ) : room.status === 'Vacant' ? (
                        <div className="bg-blue-950/20 p-4 rounded-xl border border-blue-500/20 text-center mb-4">
                          <p className="text-xs text-blue-300 font-medium mb-1">Ready for Move-In</p>
                          <p className="text-[11px] text-slate-400">Deposit: ₹{(room.rentAmount * 2).toLocaleString('en-IN')}</p>
                        </div>
                      ) : (
                        <div className="bg-amber-950/20 p-4 rounded-xl border border-amber-500/20 text-center mb-4">
                          <p className="text-xs text-amber-300 font-medium">Under Maintenance / Repairs</p>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
                      {room.status === 'Occupied' ? (
                        <button
                          onClick={() => handleVacateRoom(room.id)}
                          className="text-xs text-rose-400 hover:text-rose-300 font-medium transition"
                        >
                          Terminate / Vacate
                        </button>
                      ) : room.status === 'Vacant' ? (
                        <button
                          onClick={() => setSelectedRoomForTenant(room)}
                          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2 rounded-xl text-xs font-semibold shadow transition flex items-center justify-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" /> Assign Tenant (Check-in)
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            setRooms(rooms.map(r => r.id === room.id ? { ...r, status: 'Vacant' } : r));
                          }}
                          className="text-xs text-emerald-400 hover:underline font-medium"
                        >
                          Mark Ready (Complete Repair)
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: PAYMENTS & LEDGER */}
          {activeTab === 'payments' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">Rent & Payment Ledger (March 2026)</h2>
                  <p className="text-sm text-slate-400">Track collections, UPI references, receipts, and pending dues</p>
                </div>
                <div className="flex gap-3">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl text-center">
                    <span className="text-xs text-slate-400 block">Collected</span>
                    <span className="text-lg font-bold text-emerald-400">₹{totalCollectedRevenue.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-xl text-center">
                    <span className="text-xs text-slate-400 block">Pending</span>
                    <span className="text-lg font-bold text-amber-400">₹{totalPendingRevenue.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-300">
                    <thead className="bg-slate-800/80 text-xs uppercase text-slate-400 font-semibold">
                      <tr>
                        <th className="p-3.5 rounded-l-xl">Room #</th>
                        <th className="p-3.5">Tenant Name</th>
                        <th className="p-3.5">Month</th>
                        <th className="p-3.5">Amount</th>
                        <th className="p-3.5">Payment Method</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5 rounded-r-xl text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {payments.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="p-3.5 font-bold text-white">Room {p.roomNumber}</td>
                          <td className="p-3.5 font-medium">{p.tenantName}</td>
                          <td className="p-3.5 text-slate-400">{p.month}</td>
                          <td className="p-3.5 font-semibold text-emerald-400">₹{p.amount.toLocaleString('en-IN')}</td>
                          <td className="p-3.5 text-slate-300">{p.paymentMethod || '—'}</td>
                          <td className="p-3.5">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                p.status === 'Paid'
                                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                  : p.status === 'Pending'
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                              }`}
                            >
                              {p.status}
                            </span>
                          </td>
                          <td className="p-3.5 text-right space-x-2">
                            {p.status !== 'Paid' ? (
                              <button
                                onClick={() => handleMarkPaid(p.id)}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-xl text-xs font-medium transition shadow"
                              >
                                Record Payment (UPI/Cash)
                              </button>
                            ) : (
                              <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
                                {p.receiptNumber}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: MAINTENANCE */}
          {activeTab === 'maintenance' && (
            <div className="space-y-6">
              <div className="bg-slate-900/80 p-6 rounded-2xl border border-slate-800 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-white">Maintenance & Repair Tickets</h2>
                  <p className="text-sm text-slate-400">Track plumbing, electrical, and facility requests across 12 units</p>
                </div>
                <button
                  onClick={() => alert('New ticket modal open simulation.')}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shadow transition flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Raise Ticket
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-full font-semibold">
                        High Priority
                      </span>
                      <h3 className="text-lg font-bold text-white mt-2">Room 108 - Water Tap Leakage</h3>
                    </div>
                    <span className="text-xs text-slate-400">March 18, 2026</span>
                  </div>
                  <p className="text-xs text-slate-300 mb-4">
                    Bathroom faucet valve dripping continuously. Plumber inspection requested.
                  </p>
                  <div className="flex justify-between items-center pt-3 border-t border-slate-800">
                    <span className="text-xs text-slate-400">Status: <strong className="text-amber-400">In Progress</strong></span>
                    <button
                      onClick={() => alert('Ticket resolved!')}
                      className="bg-slate-800 hover:bg-slate-700 text-white text-xs px-3 py-1.5 rounded-lg border border-slate-700 transition"
                    >
                      Mark Resolved
                    </button>
                  </div>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-lg">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-xs text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 rounded-full font-semibold">
                        Medium Priority
                      </span>
                      <h3 className="text-lg font-bold text-white mt-2">Room 202 (1BHK) - AC Servicing</h3>
                    </div>
                    <span className="text-xs text-slate-400">March 15, 2026</span>
                  </div>
                  <p className="text-xs text-slate-300 mb-4">
                    Annual AC filter cleaning and gas check requested by Suresh Kumar.
                  </p>
                  <div className="flex justify-between items-center pt-3 border-t border-slate-800">
                    <span className="text-xs text-slate-400">Status: <strong className="text-emerald-400">Resolved</strong></span>
                    <span className="text-xs text-slate-500">Completed on Mar 16</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ASSIGN TENANT MODAL */}
      {selectedRoomForTenant && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedRoomForTenant(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">
              Check-In Tenant: Room {selectedRoomForTenant.roomNumber} ({selectedRoomForTenant.type})
            </h3>
            <p className="text-xs text-slate-400 mb-5">
              Monthly Rent: ₹{selectedRoomForTenant.rentAmount.toLocaleString('en-IN')} • Security Deposit: ₹{(selectedRoomForTenant.rentAmount * 2).toLocaleString('en-IN')}
            </p>

            <form onSubmit={handleAssignTenant} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Tenant Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rajesh Kumar"
                  value={newTenantName}
                  onChange={(e) => setNewTenantName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={newTenantPhone}
                  onChange={(e) => setNewTenantPhone(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="rajesh@example.com"
                  value={newTenantEmail}
                  onChange={(e) => setNewTenantEmail(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-2 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setSelectedRoomForTenant(null)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white py-2.5 rounded-xl text-xs font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-xl text-xs font-semibold shadow-lg shadow-emerald-600/30 transition"
                >
                  Confirm Check-In
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
