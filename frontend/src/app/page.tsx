"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Edit2, Copy, Check, RefreshCw, Package, DollarSign, TrendingUp } from "lucide-react";

interface Order {
  order_id: string;
  agent_id: number;
  customer_name: string;
  customer_phone: string;
  city: string;
  status: string;
  total_amount: number;
  delivery_fee: number;
  net_amount: number;
  order_date: string;
  uuid: string;
  is_deleted: boolean;
  is_edited: boolean;
  original_amount?: number;
}

interface Agent {
  id: number;
  name: string;
  phone: string;
}

const mockAgents: Agent[] = [
  { id: 1, name: "أحمد محمد علي", phone: "07701234567" },
  { id: 2, name: "محمد حسن كريم", phone: "07712345678" },
];

const mockOrders: Order[] = [
  {
    order_id: "ORD-2024-001",
    agent_id: 1,
    customer_name: "فاطمة الزهراء",
    customer_phone: "07501111111",
    city: "بغداد",
    status: "واصل",
    total_amount: 50000,
    delivery_fee: 5000,
    net_amount: 45000,
    order_date: "2024-06-01",
    uuid: "df3acc8b-1234-5678-9abc-def012345678",
    is_deleted: false,
    is_edited: false,
  },
  {
    order_id: "ORD-2024-002",
    agent_id: 2,
    customer_name: "حسن محمود",
    customer_phone: "07502222222",
    city: "البصرة",
    status: "جزئي",
    total_amount: 75000,
    delivery_fee: 7500,
    net_amount: 60000,
    order_date: "2024-06-02",
    uuid: "ab12cd34-5678-90ab-cdef-123456789012",
    is_deleted: false,
    is_edited: true,
    original_amount: 67500,
  },
];

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [orders] = useState<Order[]>(mockOrders);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ar-IQ", { style: "currency", currency: "IQD", minimumFractionDigits: 0 }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "واصل": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "جزئي": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-bg dark:to-dark-card transition-colors duration-300">
      <header className="bg-white dark:bg-dark-card shadow-lg border-b border-gray-200 dark:border-dark-border sticky top-0 z-50">
        <div className="max-w-[98%] mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-primary-600 to-primary-800 p-2 rounded-xl">
              <Package className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">منظومة إنجاز</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">نظام إدارة وتسوية طلبات الوكلاء</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              {darkMode ? <Sun className="w-6 h-6 text-yellow-500" /> : <Moon className="w-6 h-6 text-gray-700" />}
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors">
              <RefreshCw className="w-5 h-5" /><span>مزامنة</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[98%] mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-dark-border">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-gray-600 dark:text-gray-400 mb-1">إجمالي الطلبات</p><p className="text-3xl font-bold text-gray-900 dark:text-white">{orders.filter(o => !o.is_deleted).length}</p></div>
              <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-xl"><Package className="w-8 h-8 text-blue-600 dark:text-blue-400" /></div>
            </div>
          </div>
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-dark-border">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-gray-600 dark:text-gray-400 mb-1">الطلبات الواصلة</p><p className="text-3xl font-bold text-green-600 dark:text-green-400">{orders.filter(o => o.status === "واصل" && !o.is_deleted).length}</p></div>
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-xl"><Check className="w-8 h-8 text-green-600 dark:text-green-400" /></div>
            </div>
          </div>
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-dark-border">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-gray-600 dark:text-gray-400 mb-1">إجمالي المستلم</p><p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(orders.filter(o => !o.is_deleted).reduce((s, o) => s + o.net_amount + o.delivery_fee, 0))}</p></div>
              <div className="bg-green-100 dark:bg-green-900 p-3 rounded-xl"><DollarSign className="w-8 h-8 text-green-600 dark:text-green-400" /></div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl shadow-lg p-6 text-white">
            <div className="flex items-center justify-between">
              <div><p className="text-sm text-primary-100 mb-1">صافي مستحقات الوكيل</p><p className="text-3xl font-bold">{formatCurrency(orders.filter(o => !o.is_deleted).reduce((s, o) => s + o.net_amount, 0))}</p></div>
              <div className="bg-white/20 p-3 rounded-xl"><TrendingUp className="w-8 h-8" /></div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg p-6 mb-6 border border-gray-200 dark:border-dark-border">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2"><Package className="w-6 h-6" />كشف الحساب</h2>
            <div className="flex gap-2 flex-wrap">
              {["all", "واصل", "جزئي"].map((status) => (
                <button key={status} onClick={() => setStatusFilter(status)} className={`px-4 py-2 rounded-lg transition-colors ${statusFilter === status ? "bg-primary-600 text-white" : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"}`}>
                  {status === "all" ? "الكل" : status}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-dark-card rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-dark-border">
          <div className="overflow-x-auto">
            <table className="w-full min-w-max">
              <thead className="bg-gray-50 dark:bg-gray-800">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">رقم الطلب</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">الزبون</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">المحافظة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">الحالة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">الإجمالي</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">عمولة الشحن</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">الصافي</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700 dark:text-gray-300">UUID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-dark-border">
                {orders.filter(o => (statusFilter === "all" || o.status === statusFilter) && !o.is_deleted).map((order) => (
                  <tr key={order.order_id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{order.order_id}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300"><div className="font-medium">{order.customer_name}</div><div className="text-xs text-gray-500">{order.customer_phone}</div></td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{order.city}</td>
                    <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>{order.status}</span></td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(order.total_amount)}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">{formatCurrency(order.delivery_fee)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 group">
                        <span className="text-sm font-medium text-gray-900 dark:text-white">{formatCurrency(order.net_amount)}</span>
                        {order.is_edited && order.original_amount && <span className="text-xs text-gray-500 line-through">{formatCurrency(order.original_amount)}</span>}
                        <button className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-primary-600 transition-opacity" title="تعديل الصافي"><Edit2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-gray-600 dark:text-gray-400 cursor-pointer hover:text-primary-600" title={order.uuid}>{order.uuid.slice(0, 8)}...</span>
                        <button className="p-1 text-gray-400 hover:text-primary-600 transition-colors" title="نسخ UUID"><Copy className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2"><DollarSign className="w-7 h-7" />ملخص التسويات المالية</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-primary-100 text-sm mb-2">إجمالي المبالغ المستلمة</p>
              <p className="text-2xl font-bold">{formatCurrency(orders.reduce((s, o) => s + o.net_amount + o.delivery_fee, 0))}</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4">
              <p className="text-primary-100 text-sm mb-2">إجمالي عمولات الشحن</p>
              <p className="text-2xl font-bold">{formatCurrency(orders.reduce((s, o) => s + o.delivery_fee, 0))}</p>
            </div>
            <div className="bg-white/20 backdrop-blur rounded-xl p-4 border-2 border-white/30">
              <p className="text-primary-100 text-sm mb-2">صافي مستحقات الوكيل للشركة</p>
              <p className="text-3xl font-bold">{formatCurrency(orders.reduce((s, o) => s + o.net_amount, 0))}</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white dark:bg-dark-card border-t border-gray-200 dark:border-dark-border mt-12 py-8">
        <div className="max-w-[98%] mx-auto px-4 text-center text-gray-600 dark:text-gray-400">
          <p className="mb-2">© 2024 منظومة إنجاز لإدارة الطلبات المالية</p>
          <p className="text-sm">نظام متكامل لمزامنة وتتبع وتدقيق طلبات وكلاء الشحن من Megarecon ERP</p>
        </div>
      </footer>
    </div>
  );
}
