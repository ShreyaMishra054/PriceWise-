import React, { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Activity,
  Layers,
  RefreshCw,
  ShieldCheck,
  Store,
  Tag,
  Users,
} from 'lucide-react';
import { adminApi, catalogApi, formatINR, retailerApi } from '../api/client';

export const AdminDashboardPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<'retailers' | 'listings' | 'users' | 'categories'>('retailers');
  const [editingPrices, setEditingPrices] = useState<Record<number, string>>({});
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);

  const { data: users = [] } = useQuery({
    queryKey: ['admin-users'],
    queryFn: adminApi.listUsers,
  });

  const { data: retailers = [] } = useQuery({
    queryKey: ['retailers'],
    queryFn: () => retailerApi.getRetailers(),
  });

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => catalogApi.getCategories(),
  });

  const { data: listings = [] } = useQuery({
    queryKey: ['admin-listings'],
    queryFn: adminApi.listListings,
  });

  const userMutation = useMutation({
    mutationFn: ({ id, role, enabled }: { id: number; role?: string; enabled?: boolean }) =>
      adminApi.updateUser(id, { role, enabled }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      setStatusFeedback('User permissions updated.');
    },
  });

  const retailerStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: number; status: string }) =>
      adminApi.updateRetailerStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['retailers'] });
      queryClient.invalidateQueries({ queryKey: ['comparison'] });
      setStatusFeedback('Retailer adapter status updated and comparison cache invalidated.');
    },
  });

  const priceMutation = useMutation({
    mutationFn: ({ id, price, sku }: { id: number; price: number; sku: string }) =>
      adminApi.updateListingPrice(id, price, sku),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-listings'] });
      queryClient.invalidateQueries({ queryKey: ['listing-summary'] });
      setStatusFeedback('Listing price updated in MySQL, Redis cache evicted, and Kafka event published.');
    },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="rounded-3xl border border-purple-200 bg-pw-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-pw-secondary px-3 py-1 text-xs font-bold text-pw-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin Operations Console
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-pw-text">
            Platform Management &amp; Adapter Monitor
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-pw-muted">
            Manage users, monitor modular retailer adapters, update listing prices, and inspect categories.
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Registered Users', value: users.length, icon: Users },
          { label: 'Retailer Adapters', value: retailers.length, icon: Store },
          { label: 'Active Categories', value: categories.length, icon: Layers },
          { label: 'Tracked Listings', value: listings.length, icon: Tag },
        ].map((stat) => (
          <div key={stat.label} className="pw-card p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-pw-muted">{stat.label}</p>
              <p className="mt-1 text-2xl font-extrabold text-pw-text">{stat.value}</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pw-secondary text-pw-primary">
              <stat.icon className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>

      {statusFeedback && (
        <div className="rounded-2xl border border-green-200 bg-pw-success-bg px-4 py-3 text-xs font-semibold text-pw-success flex items-center justify-between">
          <span>{statusFeedback}</span>
          <button onClick={() => setStatusFeedback(null)} className="underline">
            Dismiss
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-pw-border pb-3">
        {[
          { id: 'retailers', label: 'Retailer Integrations', icon: Activity },
          { id: 'listings', label: 'Listings & Price Simulator', icon: Tag },
          { id: 'users', label: 'User Management', icon: Users },
          { id: 'categories', label: 'Categories', icon: Layers },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === tab.id
                ? 'bg-pw-primary text-white'
                : 'bg-pw-surface text-pw-text hover:bg-pw-secondary hover:text-pw-primary'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Retailers Tab */}
      {activeTab === 'retailers' && (
        <div className="overflow-x-auto rounded-2xl border border-pw-border bg-white shadow-card">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-pw-border bg-pw-surface text-xs font-bold uppercase text-pw-muted">
                <th className="px-5 py-3.5">Retailer</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Data Source</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Circuit / Availability Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pw-border text-sm">
              {retailers.map((r) => (
                <tr key={r.id} className="hover:bg-pw-surface/50">
                  <td className="px-5 py-3.5 font-bold text-pw-text">{r.retailerName}</td>
                  <td className="px-5 py-3.5 text-xs font-semibold text-pw-muted">{r.supportedCategory}</td>
                  <td className="px-5 py-3.5 text-xs text-pw-muted">{r.dataSourceLabel}</td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        r.integrationStatus === 'ACTIVE_MOCK'
                          ? 'bg-pw-success-bg text-pw-success'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {r.integrationStatus}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        retailerStatusMutation.mutate({
                          id: r.id,
                          status: r.integrationStatus === 'ACTIVE_MOCK' ? 'MAINTENANCE' : 'ACTIVE_MOCK',
                        })
                      }
                      className="pw-btn-secondary py-1.5 px-3 text-xs"
                    >
                      <RefreshCw className="h-3 w-3" />
                      {r.integrationStatus === 'ACTIVE_MOCK' ? 'Simulate Outage' : 'Restore Adapter'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Listings Tab */}
      {activeTab === 'listings' && (
        <div className="overflow-x-auto rounded-2xl border border-pw-border bg-white shadow-card">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-pw-border bg-pw-surface text-xs font-bold uppercase text-pw-muted">
                <th className="px-5 py-3.5">SKU / Brand</th>
                <th className="px-5 py-3.5">Retailer</th>
                <th className="px-5 py-3.5">Current Price</th>
                <th className="px-5 py-3.5">Update Price (Triggers Kafka + Redis Evict)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pw-border text-sm">
              {listings.slice(0, 30).map((l) => (
                <tr key={l.id} className="hover:bg-pw-surface/50">
                  <td className="px-5 py-3">
                    <div className="font-bold text-pw-text">{l.productSku}</div>
                    <div className="text-xs text-pw-muted">
                      {l.matchedBrand} • {l.matchedModel}
                    </div>
                  </td>
                  <td className="px-5 py-3 font-semibold text-pw-text">{l.retailerName}</td>
                  <td className="px-5 py-3 font-extrabold text-pw-primary">{formatINR(l.price)}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={editingPrices[l.id] ?? String(l.price)}
                        onChange={(e) =>
                          setEditingPrices((prev) => ({ ...prev, [l.id]: e.target.value }))
                        }
                        className="w-28 rounded-xl border border-pw-border px-3 py-1.5 text-xs font-bold text-pw-text focus:border-pw-primary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          priceMutation.mutate({
                            id: l.id,
                            price: Number(editingPrices[l.id] ?? l.price),
                            sku: l.productSku,
                          })
                        }
                        className="pw-btn-primary py-1.5 px-3 text-xs"
                      >
                        Publish Price
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className="overflow-x-auto rounded-2xl border border-pw-border bg-white shadow-card">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-pw-border bg-pw-surface text-xs font-bold uppercase text-pw-muted">
                <th className="px-5 py-3.5">Name</th>
                <th className="px-5 py-3.5">Email</th>
                <th className="px-5 py-3.5">Role</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pw-border text-sm">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-pw-surface/50">
                  <td className="px-5 py-3.5 font-bold text-pw-text">{u.name}</td>
                  <td className="px-5 py-3.5 text-xs text-pw-muted">{u.email}</td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-full bg-pw-secondary px-2.5 py-0.5 text-xs font-bold text-pw-primary">
                      {u.role}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        u.enabled ? 'bg-pw-success-bg text-pw-success' : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      {u.enabled ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() =>
                        userMutation.mutate({
                          id: u.id,
                          role: u.role === 'ADMIN' ? 'USER' : 'ADMIN',
                        })
                      }
                      className="pw-btn-secondary py-1.5 px-3 text-xs"
                    >
                      Toggle Role
                    </button>
                    <button
                      type="button"
                      onClick={() => userMutation.mutate({ id: u.id, enabled: !u.enabled })}
                      className="rounded-xl border border-pw-border px-3 py-1.5 text-xs font-semibold text-pw-text hover:bg-pw-surface"
                    >
                      {u.enabled ? 'Disable' : 'Enable'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <div key={c.id} className="pw-card p-5 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-pw-text">{c.name}</span>
                <span className="rounded-full bg-pw-secondary px-2.5 py-0.5 text-[10px] font-bold text-pw-primary">
                  {c.mainCategory}
                </span>
              </div>
              <p className="text-xs text-pw-muted">{c.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
