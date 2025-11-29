import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { ListaComprasPage } from './pages/ListaComprasPage';
import { CardapiosPage } from './pages/CardapiosPage';
import { ComprasFeitasPage } from './pages/ComprasFeitasPage';
import { Layout } from './components/Layout';

const AppRoutes = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Carregando...</div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
      />
      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />}
      />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/listas-de-compras"
        element={
          <ProtectedRoute>
            <Layout>
              <ListaComprasPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/cardapios"
        element={
          <ProtectedRoute>
            <Layout>
              <CardapiosPage />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/compras-feitas"
        element={
          <ProtectedRoute>
            <Layout>
              <ComprasFeitasPage />
            </Layout>
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
