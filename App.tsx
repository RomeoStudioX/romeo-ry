import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AppDetail from './pages/AppDetail';
import InstallPage from './pages/InstallPage';
import GuidePage from './pages/GuidePage';
import WelcomeModal from './components/WelcomeModal';
import { useRoute } from './lib/router';

export default function App() {
  const route = useRoute();

  let page = <Home />;
  if (route.startsWith('/app/')) {
    page = <AppDetail slug={decodeURIComponent(route.slice(5))} />;
  } else if (route === '/install') {
    page = <InstallPage />;
  } else if (route === '/guide') {
    page = <GuidePage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-night-950">
      <Navbar route={route} />
      <main className="flex-1">{page}</main>
      <Footer />
      <WelcomeModal />
    </div>
  );
}
