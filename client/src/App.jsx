import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthModal } from './components/AuthModal';
import { SafarLoadingIntro } from './components/SafarLoadingIntro';
import { TopLoadingBar } from './components/TopLoadingBar';

// Route-Based Code Splitting: Pages load on demand to minimize initial bundle payload
const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })));
const Destinations = lazy(() => import('./pages/Destinations').then((m) => ({ default: m.Destinations })));
const DestinationDetail = lazy(() => import('./pages/DestinationDetail').then((m) => ({ default: m.DestinationDetail })));
const Packages = lazy(() => import('./pages/Packages').then((m) => ({ default: m.Packages })));
const PackageDetail = lazy(() => import('./pages/PackageDetail').then((m) => ({ default: m.PackageDetail })));
const BookNow = lazy(() => import('./pages/BookNow').then((m) => ({ default: m.BookNow })));
const BookingSuccess = lazy(() => import('./pages/BookingSuccess').then((m) => ({ default: m.BookingSuccess })));
const MyBookings = lazy(() => import('./pages/MyBookings').then((m) => ({ default: m.MyBookings })));
const Login = lazy(() => import('./pages/Login').then((m) => ({ default: m.Login })));
const Register = lazy(() => import('./pages/Register').then((m) => ({ default: m.Register })));

const RouteLoadingFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-warm-950 text-amber-400 font-sans">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 rounded-full border-2 border-amber-500/20 border-t-amber-400 animate-spin" />
      <span className="text-[10px] uppercase tracking-[0.25em] text-amber-400/70 font-semibold">Atelier Loading...</span>
    </div>
  </div>
);

function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <div className="flex flex-col min-h-screen bg-warm-950 text-stone-100 font-serif selection:bg-amber-500 selection:text-stone-950">
      <TopLoadingBar />
      <SafarLoadingIntro />
      <ScrollToTop />
      <Navbar />
      <AuthModal />

      <main className="flex-grow">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/:slug" element={<DestinationDetail />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/packages/:id" element={<PackageDetail />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Strictly Protected Routes (Must be logged in!) */}
            <Route
              path="/book/:packageId"
              element={
                <ProtectedRoute>
                  <BookNow />
                </ProtectedRoute>
              }
            />
            <Route
              path="/invoice/:id"
              element={
                <ProtectedRoute>
                  <BookingSuccess />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-bookings"
              element={
                <ProtectedRoute>
                  <MyBookings />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>

      {!isLandingPage && <Footer />}
    </div>
  );
}

export default App;
