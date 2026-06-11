import { BrowserRouter, Routes, Route } from 'react-router';
import { LanguageProvider } from './contexts/LanguageContext';
import { AdminProvider } from './contexts/AdminContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { BiodiversityPage } from './pages/BiodiversityPage';
import { EcotourismPage } from './pages/EcotourismPage';
import { ZonesPage } from './pages/ZonesPage';
import { WasurInfoPage } from './pages/WasurInfoPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { GalleryPage } from './pages/GalleryPage';
import { InfoPage } from './pages/InfoPage';
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AdminProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/biodiversity" element={<BiodiversityPage />} />
                <Route path="/ecotourism" element={<EcotourismPage />} />
                <Route path="/zones" element={<ZonesPage />} />
                <Route path="/wasur-info" element={<WasurInfoPage />} />
                <Route path="/destinations" element={<DestinationsPage />} />
                <Route path="/accommodation" element={<AccommodationPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/info" element={<InfoPage />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/*" element={<AdminDashboard />} />
              </Routes>
            </main>
            <Footer />
            <Toaster />
          </div>
        </AdminProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
