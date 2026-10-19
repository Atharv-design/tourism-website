import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthModal } from './components/AuthModal';
import { SafarLoadingIntro } from './components/SafarLoadingIntro';
import { TopLoadingBar } from './components/TopLoadingBar';

import { Home } from './pages/Home';
import { Destinations } from './pages/Destinations';
import { DestinationDetail } from './pages/DestinationDetail';
import { Packages } from './pages/Packages';
import { PackageDetail } from './pages/PackageDetail';
import { BookNow } from './pages/BookNow';
import { BookingSuccess } from './pages/BookingSuccess';
import { MyBookings } from './pages/MyBookings';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { CinematicShowcase } from './pages/CinematicShowcase';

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
  const isShowcasePage = location.pathname === '/showcase';

  return (
    <div className="flex flex-col min-h-screen bg-warm-950 text-stone-100 font-serif selection:bg-amber-500 selection:text-stone-950">
      <TopLoadingBar />
      <SafarLoadingIntro />
      <ScrollToTop />
      {!isShowcasePage && <Navbar />}
      <AuthModal />

      <main className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/showcase" element={<CinematicShowcase />} />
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
      </main>

      {!isLandingPage && !isShowcasePage && <Footer />}
    </div>
  );
}

export default App;
