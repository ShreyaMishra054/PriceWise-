import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, BellRing, Check, Plus, Trash2 } from 'lucide-react';
import { alertsApi, catalogApi, formatINR, retailerApi } from '../api/client';
import { PriceAlertModal } from '../components/PriceAlertModal';

export const PriceAlertsPage: React.FC = () => {
  const queryClient = useQueryClient();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProdId, setSelectedProdId] = useState<number>(1);

  const { data: alerts = [], isLoading: alertsLoading } = useQuery({
    queryKey: ['alerts'],
    queryFn: alertsApi.listAlerts,
  });

  const { data: notifications = [] } = useQuery({
    queryKey: ['notifications'],
    queryFn: alertsApi.listNotifications,
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products-alerts-pick'],
    queryFn: () => catalogApi.getProducts(),
  });

  const { data: summaries = {} } = useQuery({
    queryKey: ['listing-summary'],
    queryFn: retailerApi.getListingSummary,
  });

  const deleteMutation = useMutation({
    mutationFn: alertsApi.deleteAlert,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['alerts'] }),
  });

  const markReadMutation = useMutation({
    mutationFn: alertsApi.markRead,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  });

  const selectedProduct = products.find((p) => p.id === selectedProdId) || products[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="rounded-3xl border border-purple-200 bg-pw-surface p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-pw-secondary px-3 py-1 text-xs font-bold text-pw-primary">
            <BellRing className="h-3.5 w-3.5" />
            Kafka Event-Driven Price Tracking
          </div>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-pw-text">
            Price Alerts &amp; Notifications
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-pw-muted">
            Set target prices on products and receive instant alerts when any retailer drops below your target.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <select
            value={selectedProdId}
            onChange={(e) => setSelectedProdId(Number(e.target.value))}
            className="rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-pw-text focus:border-pw-primary focus:outline-none"
          >
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.brand} — {p.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            disabled={!selectedProduct}
            className="pw-btn-primary shrink-0"
          >
            <Plus className="h-4 w-4" />
            New Price Alert
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Active & Triggered Alerts */}
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-lg font-extrabold text-pw-text">Your Price Alerts ({alerts.length})</h2>

          {alertsLoading ? (
            <div className="h-48 rounded-2xl bg-pw-surface animate-pulse" />
          ) : alerts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-purple-200 bg-pw-surface p-10 text-center space-y-3">
              <Bell className="h-8 w-8 text-pw-primary mx-auto" />
              <p className="text-sm font-semibold text-pw-text">No active price alerts yet</p>
              <p className="text-xs text-pw-muted">
                Choose a product above or click &ldquo;Set Price Alert&rdquo; on any product page.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="pw-card p-5 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/products/${alert.productId}`}
                        className="text-base font-bold text-pw-text hover:text-pw-primary"
                      >
                        {alert.productName}
                      </Link>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          alert.status === 'TRIGGERED'
                            ? 'bg-pw-success-bg text-pw-success'
                            : 'bg-pw-secondary text-pw-primary'
                        }`}
                      >
                        {alert.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs text-pw-muted">
                      <span>
                        Target: <strong className="text-pw-text">{formatINR(alert.targetPrice)}</strong>
                      </span>
                      {alert.currentPrice != null && (
                        <span>
                          Observed: <strong className="text-pw-text">{formatINR(alert.currentPrice)}</strong>
                        </span>
                      )}
                      {alert.lastTriggeredPrice != null && (
                        <span className="text-pw-success font-semibold">
                          Triggered at {formatINR(alert.lastTriggeredPrice)}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteMutation.mutate(alert.id)}
                    className="rounded-xl border border-pw-border p-2.5 text-pw-muted hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                    title="Remove alert"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Feed */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-lg font-extrabold text-pw-text">
            Triggered Notifications ({notifications.length})
          </h2>

          {notifications.length === 0 ? (
            <div className="rounded-2xl border border-pw-border bg-white p-8 text-center text-xs text-pw-muted">
              Triggered price drop notifications will appear here automatically.
            </div>
          ) : (
            <div className="space-y-3">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`rounded-2xl border p-4 transition-colors ${
                    n.isRead
                      ? 'border-pw-border bg-white'
                      : 'border-purple-200 bg-pw-surface shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-pw-text">{n.title}</h4>
                      <p className="mt-1 text-xs text-pw-muted leading-relaxed">{n.message}</p>
                      <p className="mt-2 text-[10px] font-medium text-pw-muted">
                        {new Date(n.createdAt).toLocaleString('en-IN')}
                      </p>
                    </div>
                    {!n.isRead && (
                      <button
                        type="button"
                        onClick={() => markReadMutation.mutate(n.id)}
                        className="rounded-lg bg-white border border-purple-200 p-1.5 text-pw-primary hover:bg-pw-secondary"
                        title="Mark as read"
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {selectedProduct && (
        <PriceAlertModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          productId={selectedProduct.id}
          productName={selectedProduct.name}
          currentPrice={summaries[String(selectedProduct.id)]?.lowestPrice}
        />
      )}
    </div>
  );
};
