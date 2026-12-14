'use client';

import dynamic from 'next/dynamic';
import { ToastProvider } from '@/components/Toast';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import ScrollToTop from '@/components/ScrollToTop';

// react-toastify is only used by the admin Categories page: load it after the page is interactive
// instead of shipping it in every page's startup JavaScript.
const ToastContainer = dynamic(() => import('react-toastify').then((m) => m.ToastContainer), { ssr: false });

// Same provider order as the old main.jsx:
// ToastProvider > AuthProvider > CartProvider (CartProvider uses both useToast and useAuth).
export default function Providers({ children }) {
  return (
    <ToastProvider>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
          {children}
          {/* react-toastify is used by the admin Categories page */}
          <ToastContainer position="top-right" autoClose={3000} />
        </CartProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
