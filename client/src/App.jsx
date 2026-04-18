import { Dashboard } from './pages/Dashboard';
import { Auth } from './pages/Auth';
import { useStore } from './store/useStore';

function App() {
  const { isAuthenticated } = useStore();

  return (
    <div className="dark bg-background min-h-screen font-sans">
      {isAuthenticated ? <Dashboard /> : <Auth />}
    </div>
  );
}

export default App;
