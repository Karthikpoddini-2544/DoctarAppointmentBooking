import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import PageProgressBar from './PageProgressBar.jsx';

export default function Layout() {
  const location = useLocation();

  return (
    <>
      <PageProgressBar />
      <Navbar />
      <main key={location.pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
