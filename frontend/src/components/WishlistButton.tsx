import React from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { wishlistApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { Product } from '../types';

interface WishlistButtonProps {
  product: Product;
  currentLowestPrice?: number;
  variant?: 'icon' | 'pill';
}

export const WishlistButton: React.FC<WishlistButtonProps> = ({
  product,
  currentLowestPrice,
  variant = 'icon',
}) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: wishlist = [] } = useQuery({
    queryKey: ['wishlist'],
    queryFn: wishlistApi.list,
    enabled: !!user,
    staleTime: 30_000,
  });

  const isSaved = wishlist.some((w) => w.productId === product.id);

  const toggleMutation = useMutation({
    mutationFn: async () => {
      if (isSaved) {
        await wishlistApi.remove(product.id);
      } else {
        await wishlistApi.add({
          productId: product.id,
          productName: product.name,
          brand: product.brand,
          imageUrl: product.imageUrl,
          trackedPrice: currentLowestPrice,
          currentLowestPrice,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
  });

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    toggleMutation.mutate();
  };

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={handleClick}
        disabled={toggleMutation.isPending}
        className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
          isSaved
            ? 'border-pink-200 bg-pink-50 text-pink-600'
            : 'border-pw-border bg-white text-pw-text hover:border-pw-primary hover:text-pw-primary'
        }`}
      >
        <Heart className={`h-4 w-4 ${isSaved ? 'fill-pink-500 text-pink-500' : ''}`} />
        {isSaved ? 'Saved in Wishlist' : 'Add to Wishlist'}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={toggleMutation.isPending}
      className={`flex h-9 w-9 items-center justify-center rounded-full border bg-white/95 shadow-sm transition-colors ${
        isSaved
          ? 'border-pink-200 text-pink-500'
          : 'border-pw-border text-pw-muted hover:border-pw-primary hover:text-pw-primary'
      }`}
      aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
      title={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
    >
      <Heart className={`h-4 w-4 ${isSaved ? 'fill-pink-500 text-pink-500' : ''}`} />
    </button>
  );
};
