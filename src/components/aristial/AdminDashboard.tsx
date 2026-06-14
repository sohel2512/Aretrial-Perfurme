'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession } from 'next-auth/react';
import { format } from 'date-fns';
import {
  X,
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  Star,
  Mail,
  ArrowRight,
  TrendingUp,
  Clock,
  AlertCircle,
  Loader2,
  ChevronRight,
  MessageSquare,
  BarChart3,
  RefreshCw,
} from 'lucide-react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

interface AdminStats {
  totalProducts: number;
  activeProducts: number;
  totalOrders: number;
  pendingOrders: number;
  totalUsers: number;
  totalReviews: number;
  totalSubscribers: number;
  totalRevenue: number;
  recentOrders: RecentOrder[];
  topProducts: TopProduct[];
  recentReviews: RecentReview[];
  unreadMessages: number;
}

interface RecentOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  items: number;
}

interface TopProduct {
  id: string;
  name: string;
  price: number;
  sold: number;
  revenue: number;
  image?: string;
}

interface RecentReview {
  id: string;
  productName: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const statusConfig: Record<
  RecentOrder['status'],
  { label: string; className: string }
> = {
  pending: {
    label: 'Pending',
    className: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  },
  confirmed: {
    label: 'Confirmed',
    className: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  },
  shipped: {
    label: 'Shipped',
    className: 'bg-purple-500/15 text-purple-400 border-purple-500/20',
  },
  delivered: {
    label: 'Delivered',
    className: 'bg-green-500/15 text-green-400 border-green-500/20',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-red-500/15 text-red-400 border-red-500/20',
  },
};

function formatCurrency(value: number): string {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function formatDate(dateStr: string): string {
  try {
    return format(new Date(dateStr), 'MMM d, yyyy');
  } catch {
    return dateStr;
  }
}

function formatDateTime(dateStr: string): string {
  try {
    return format(new Date(dateStr), 'MMM d, yyyy h:mm a');
  } catch {
    return dateStr;
  }
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${
            i < rating
              ? 'text-gold fill-gold'
              : 'text-platinum/15 fill-none'
          }`}
        />
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stat Card
// ---------------------------------------------------------------------------

function StatCard({
  icon: Icon,
  label,
  value,
  subValue,
  trend,
  index,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  subValue?: string;
  trend?: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group bg-charcoal/50 border border-gold/10 p-5 hover:border-gold/25 transition-all duration-500"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-9 h-9 flex items-center justify-center border border-gold/15 bg-gold/5">
          <Icon className="w-4 h-4 text-gold" />
        </div>
        {trend && (
          <span className="text-[10px] tracking-wide text-green-400/80 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>
      <p className="text-[10px] tracking-luxury text-platinum/40 font-medium mb-1.5">
        {label}
      </p>
      <p className="font-serif text-2xl text-pearl font-light">{value}</p>
      {subValue && (
        <p className="text-[11px] text-platinum/40 mt-1">{subValue}</p>
      )}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Section Header
// ---------------------------------------------------------------------------

function SectionHeader({
  icon: Icon,
  title,
  action,
  onAction,
}: {
  icon: React.ElementType;
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2.5">
        <Icon className="w-4 h-4 text-gold/60" />
        <h3 className="font-serif text-lg text-pearl font-light">{title}</h3>
      </div>
      {action && onAction && (
        <button
          onClick={onAction}
          className="flex items-center gap-1.5 text-[10px] tracking-wide text-gold/60 hover:text-gold transition-colors duration-300"
        >
          {action}
          <ChevronRight className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main Component
// ---------------------------------------------------------------------------

export default function AdminDashboard({ isOpen, onClose }: AdminDashboardProps) {
  const { data: session, status: authStatus } = useSession();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/admin/stats');
      if (!res.ok) {
        throw new Error(`Failed to fetch stats (${res.status})`);
      }
      const data: AdminStats = await res.json();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && session?.user) {
      fetchStats();
    }
  }, [isOpen, session, fetchStats]);

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Auth guard
  const isAdmin =
    authStatus === 'authenticated' &&
    (session?.user as Record<string, unknown> | undefined)?.role === 'admin';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[300] bg-obsidian/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Dashboard Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{
              duration: 0.5,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="fixed inset-2 sm:inset-4 md:inset-6 lg:inset-8 z-[300] glass-strong overflow-hidden flex flex-col"
          >
            {/* ---- Header ---- */}
            <header className="flex items-center justify-between px-6 py-5 border-b border-gold/10 flex-shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-gold/20 bg-gold/5">
                  <BarChart3 className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h2 className="font-serif text-xl text-pearl font-light tracking-wide">
                    Administration
                  </h2>
                  <p className="text-[10px] tracking-luxury text-platinum/40 font-medium mt-0.5">
                    Dashboard Overview
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Unread messages indicator */}
                {stats?.unreadMessages != null && stats.unreadMessages > 0 && (
                  <span className="hidden sm:flex items-center gap-1.5 text-[10px] tracking-wide text-gold/80 bg-gold/5 border border-gold/15 px-3 py-1.5">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {stats.unreadMessages} unread
                  </span>
                )}

                <button
                  onClick={fetchStats}
                  disabled={loading}
                  className="w-9 h-9 flex items-center justify-center border border-gold/15 text-platinum/40 hover:text-gold hover:border-gold/30 transition-all duration-300 disabled:opacity-40"
                  title="Refresh data"
                >
                  <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                </button>

                <button
                  onClick={onClose}
                  className="w-9 h-9 flex items-center justify-center border border-gold/15 text-platinum/40 hover:text-gold hover:border-gold/30 transition-all duration-300"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* ---- Scrollable Body ---- */}
            <main className="flex-1 overflow-y-auto px-6 py-6" style={{ scrollbarWidth: 'thin' }}>
              {/* Auth Guard */}
              {!isAdmin && authStatus !== 'loading' && (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <div className="w-16 h-16 flex items-center justify-center border border-gold/15 bg-charcoal/50">
                    <AlertCircle className="w-7 h-7 text-gold/60" />
                  </div>
                  <p className="font-serif text-xl text-pearl font-light">
                    Access Restricted
                  </p>
                  <p className="text-sm text-platinum/40 max-w-sm">
                    You do not have the required privileges to view this dashboard. Please contact the site administrator.
                  </p>
                </div>
              )}

              {/* Loading */}
              {isAdmin && loading && !stats && (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <Loader2 className="w-8 h-8 text-gold animate-spin" />
                  <p className="text-sm text-platinum/40">Loading dashboard data...</p>
                </div>
              )}

              {/* Error */}
              {isAdmin && error && !stats && (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4">
                  <div className="w-16 h-16 flex items-center justify-center border border-red-500/20 bg-red-500/5">
                    <AlertCircle className="w-7 h-7 text-red-400/80" />
                  </div>
                  <p className="font-serif text-xl text-pearl font-light">
                    Something went wrong
                  </p>
                  <p className="text-sm text-platinum/40 max-w-sm">{error}</p>
                  <button
                    onClick={fetchStats}
                    className="btn-gold px-6 py-2.5 text-[10px] mt-2"
                  >
                    Try Again
                  </button>
                </div>
              )}

              {/* Dashboard Content */}
              {isAdmin && stats && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="space-y-8"
                >
                  {/* ===== Stats Grid ===== */}
                  <section>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                      <StatCard
                        icon={DollarSign}
                        label="Revenue"
                        value={formatCurrency(stats.totalRevenue)}
                        subValue={`${stats.totalOrders} orders processed`}
                        trend="+12.5%"
                        index={0}
                      />
                      <StatCard
                        icon={ShoppingBag}
                        label="Orders"
                        value={stats.totalOrders.toLocaleString()}
                        subValue={`${stats.pendingOrders} pending`}
                        index={1}
                      />
                      <StatCard
                        icon={Package}
                        label="Products"
                        value={stats.totalProducts.toLocaleString()}
                        subValue={`${stats.activeProducts} active`}
                        index={2}
                      />
                      <StatCard
                        icon={Users}
                        label="Users"
                        value={stats.totalUsers.toLocaleString()}
                        index={3}
                      />
                      <StatCard
                        icon={Star}
                        label="Reviews"
                        value={stats.totalReviews.toLocaleString()}
                        index={4}
                      />
                      <StatCard
                        icon={Mail}
                        label="Subscribers"
                        value={stats.totalSubscribers.toLocaleString()}
                        index={5}
                      />
                    </div>
                  </section>

                  {/* Divider */}
                  <div className="section-divider" />

                  {/* ===== Recent Orders Table ===== */}
                  <section>
                    <SectionHeader
                      icon={Clock}
                      title="Recent Orders"
                      action="Manage Orders"
                      onAction={onClose}
                    />

                    <div className="border border-gold/10 overflow-hidden">
                      {/* Desktop Table */}
                      <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="border-b border-gold/10">
                              <th className="text-[10px] tracking-luxury text-platinum/40 font-medium px-5 py-3">
                                Order
                              </th>
                              <th className="text-[10px] tracking-luxury text-platinum/40 font-medium px-5 py-3">
                                Customer
                              </th>
                              <th className="text-[10px] tracking-luxury text-platinum/40 font-medium px-5 py-3">
                                Date
                              </th>
                              <th className="text-[10px] tracking-luxury text-platinum/40 font-medium px-5 py-3 text-right">
                                Total
                              </th>
                              <th className="text-[10px] tracking-luxury text-platinum/40 font-medium px-5 py-3 text-center">
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {stats.recentOrders.length === 0 && (
                              <tr>
                                <td colSpan={5} className="text-center py-12 text-platinum/30 text-sm">
                                  No orders yet
                                </td>
                              </tr>
                            )}
                            {stats.recentOrders.map((order, i) => {
                              const status = statusConfig[order.status];
                              return (
                                <motion.tr
                                  key={order.id}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.15 + i * 0.04, duration: 0.35 }}
                                  className="border-b border-gold/5 last:border-b-0 hover:bg-charcoal/30 transition-colors duration-300"
                                >
                                  <td className="px-5 py-4">
                                    <p className="text-sm text-pearl font-light">
                                      #{order.orderNumber}
                                    </p>
                                    <p className="text-[10px] text-platinum/30 mt-0.5">
                                      {order.items} {order.items === 1 ? 'item' : 'items'}
                                    </p>
                                  </td>
                                  <td className="px-5 py-4">
                                    <p className="text-sm text-pearl font-light">
                                      {order.customerName}
                                    </p>
                                    <p className="text-[10px] text-platinum/30 mt-0.5">
                                      {order.email}
                                    </p>
                                  </td>
                                  <td className="px-5 py-4">
                                    <p className="text-sm text-platinum/60 font-light">
                                      {formatDate(order.createdAt)}
                                    </p>
                                  </td>
                                  <td className="px-5 py-4 text-right">
                                    <p className="text-sm text-gold font-light">
                                      {formatCurrency(order.total)}
                                    </p>
                                  </td>
                                  <td className="px-5 py-4 text-center">
                                    <span
                                      className={`inline-block text-[10px] tracking-wide font-medium px-3 py-1 border ${status.className}`}
                                    >
                                      {status.label}
                                    </span>
                                  </td>
                                </motion.tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      {/* Mobile Cards */}
                      <div className="md:hidden divide-y divide-gold/5">
                        {stats.recentOrders.length === 0 && (
                          <div className="text-center py-12 text-platinum/30 text-sm">
                            No orders yet
                          </div>
                        )}
                        {stats.recentOrders.map((order, i) => {
                          const status = statusConfig[order.status];
                          return (
                            <motion.div
                              key={order.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.15 + i * 0.04, duration: 0.35 }}
                              className="p-4"
                            >
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <p className="text-sm text-pearl font-light">
                                    #{order.orderNumber}
                                  </p>
                                  <p className="text-[11px] text-platinum/40 mt-0.5">
                                    {order.customerName}
                                  </p>
                                </div>
                                <span
                                  className={`text-[9px] tracking-wide font-medium px-2.5 py-0.5 border ${status.className}`}
                                >
                                  {status.label}
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <p className="text-[11px] text-platinum/30">
                                  {formatDate(order.createdAt)} · {order.items} {order.items === 1 ? 'item' : 'items'}
                                </p>
                                <p className="text-sm text-gold font-light">
                                  {formatCurrency(order.total)}
                                </p>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </section>

                  {/* Divider */}
                  <div className="section-divider" />

                  {/* ===== Bottom Grid: Top Products + Recent Reviews ===== */}
                  <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* ---- Top Products ---- */}
                    <div>
                      <SectionHeader icon={TrendingUp} title="Top Products" />

                      <div className="border border-gold/10 divide-y divide-gold/5 max-h-96 overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
                        {stats.topProducts.length === 0 && (
                          <div className="text-center py-12 text-platinum/30 text-sm">
                            No product data yet
                          </div>
                        )}
                        {stats.topProducts.map((product, i) => (
                          <motion.div
                            key={product.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + i * 0.05, duration: 0.35 }}
                            className="flex items-center gap-4 p-4 hover:bg-charcoal/30 transition-colors duration-300"
                          >
                            {/* Rank */}
                            <span className="w-7 h-7 flex-shrink-0 flex items-center justify-center text-[11px] text-platinum/30 border border-gold/10">
                              {i + 1}
                            </span>

                            {/* Product Image */}
                            {product.image && (
                              <div className="w-10 h-12 flex-shrink-0 flex items-center justify-center">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  className="max-w-full max-h-full object-contain"
                                />
                              </div>
                            )}

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-pearl font-light truncate">
                                {product.name}
                              </p>
                              <p className="text-[10px] text-platinum/30 mt-0.5">
                                {product.sold} sold · {formatCurrency(product.revenue)} revenue
                              </p>
                            </div>

                            {/* Price */}
                            <p className="text-sm text-gold font-light flex-shrink-0">
                              {formatCurrency(product.price)}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* ---- Recent Reviews ---- */}
                    <div>
                      <SectionHeader icon={Star} title="Recent Reviews" />

                      <div className="border border-gold/10 divide-y divide-gold/5 max-h-96 overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
                        {stats.recentReviews.length === 0 && (
                          <div className="text-center py-12 text-platinum/30 text-sm">
                            No reviews yet
                          </div>
                        )}
                        {stats.recentReviews.map((review, i) => (
                          <motion.div
                            key={review.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + i * 0.05, duration: 0.35 }}
                            className="p-4 hover:bg-charcoal/30 transition-colors duration-300"
                          >
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <div className="min-w-0">
                                <p className="text-sm text-pearl font-light truncate">
                                  {review.productName}
                                </p>
                                <p className="text-[10px] text-platinum/30 mt-0.5">
                                  by {review.author} · {formatDate(review.createdAt)}
                                </p>
                              </div>
                              <StarRating rating={review.rating} />
                            </div>
                            <p className="text-[12px] text-platinum/50 leading-relaxed line-clamp-2">
                              {review.comment}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>

                  {/* Manage Orders CTA */}
                  <section className="pt-4 pb-2">
                    <button className="w-full sm:w-auto btn-gold px-8 py-4 text-[11px] flex items-center justify-center gap-2">
                      Manage Orders
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </section>
                </motion.div>
              )}
            </main>

            {/* ---- Footer ---- */}
            <footer className="flex-shrink-0 px-6 py-4 border-t border-gold/10 flex items-center justify-between">
              <p className="text-[10px] text-platinum/20 tracking-wide">
                ARISTIAL Administration Panel
              </p>
              <p className="text-[10px] text-platinum/20 tracking-wide">
                {stats
                  ? `Last updated: ${formatDateTime(new Date().toISOString())}`
                  : '—'}
              </p>
            </footer>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}