import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { BellRing, X } from 'lucide-react';
import { alertsApi, formatINR } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const alertSchema = z.object({
  targetPrice: z.coerce
    .number({ invalid_type_error: 'Enter a valid price' })
    .min(1, 'Target price must be at least ₹1'),
});

type AlertFormValues = z.infer<typeof alertSchema>;

interface PriceAlertModalProps {
  open: boolean;
  onClose: () => void;
  productId: number;
  productName: string;
  currentPrice?: number;
}

export const PriceAlertModal: React.FC<PriceAlertModalProps> = ({
  open,
  onClose,
  productId,
  productName,
  currentPrice,
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const suggestedTarget = currentPrice ? Math.max(10, Math.round(Number(currentPrice) * 0.9)) : 999;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AlertFormValues>({
    resolver: zodResolver(alertSchema),
    defaultValues: { targetPrice: suggestedTarget },
  });

  const mutation = useMutation({
    mutationFn: (values: AlertFormValues) =>
      alertsApi.createAlert({
        productId,
        productName,
        targetPrice: values.targetPrice,
        currentPrice,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['alerts'] });
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
      onClose();
    },
  });

  if (!open) return null;

  const onSubmit = (values: AlertFormValues) => {
    if (!user) {
      navigate('/login');
      return;
    }
    mutation.mutate(values);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-pw-text/30 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-3xl border border-purple-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pw-secondary text-pw-primary">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-pw-text">Set Price Drop Alert</h3>
              <p className="text-xs text-pw-muted line-clamp-1">{productName}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-pw-muted hover:bg-pw-surface hover:text-pw-text"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
          {currentPrice != null && (
            <div className="flex items-center justify-between rounded-xl bg-pw-surface px-4 py-3 text-sm">
              <span className="text-pw-muted font-medium">Current Lowest Price</span>
              <span className="font-extrabold text-pw-text">{formatINR(currentPrice)}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-pw-muted mb-1.5">
              Notify Me When Price Drops Below (₹)
            </label>
            <input
              type="number"
              step="1"
              {...register('targetPrice')}
              className="w-full rounded-xl border border-pw-border bg-white px-4 py-2.5 text-base font-bold text-pw-text focus:border-pw-primary focus:outline-none focus:ring-2 focus:ring-purple-100"
            />
            {errors.targetPrice && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.targetPrice.message}</p>
            )}
          </div>

          {mutation.isError && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
              Could not create price alert. Please ensure you are signed in.
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button type="button" onClick={onClose} className="pw-btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={mutation.isPending} className="pw-btn-primary">
              {mutation.isPending ? 'Saving...' : 'Create Alert'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
