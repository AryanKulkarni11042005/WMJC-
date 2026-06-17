import { createBrowserRouter, RouterProvider, Outlet, ScrollRestoration } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import ActivitiesPage from './pages/ActivitiesPage';
import FacultyPage from './pages/FacultyPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import EventsPage from './pages/EventsPage';
import RecruitmentPage from './pages/RecruitmentPage';

// 404 Page
function NotFoundPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <p className="font-stats font-bold text-[#D4AF37] text-8xl mb-4">404</p>
        <h1 className="font-heading font-bold text-[#0F172A] text-3xl mb-4">Page Not Found</h1>
        <p className="font-body text-slate-500 mb-8">The page you're looking for doesn't exist.</p>
        <a href="/" className="inline-flex items-center gap-2 bg-[#7F1D1D] text-white font-body font-semibold px-6 py-3 rounded-xl hover:bg-[#991B1B] transition-colors">
          Go to Homepage
        </a>
      </div>
    </main>
  );
}

// Root layout with persistent Navbar and Footer
function RootLayout() {
  return (
    <>
      <ScrollRestoration />
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'academics', element: <AcademicsPage /> },
      { path: 'admissions', element: <AdmissionsPage /> },
      { path: 'facilities', element: <FacilitiesPage /> },
      { path: 'activities', element: <ActivitiesPage /> },
      { path: 'faculty', element: <FacultyPage /> },
      { path: 'gallery', element: <GalleryPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'events', element: <EventsPage /> },
      { path: 'recruitment', element: <RecruitmentPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
