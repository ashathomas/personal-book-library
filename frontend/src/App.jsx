import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Unauthorized from './pages/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';

const AppRoutes = () => {
    const { user } = useAuth();

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Navigate
                        to={user ? '/dashboard' : '/login'}
                        replace
                    />
                }
            />

            <Route
                path="/signup"
                element={
                    user ? <Navigate to="/dashboard" /> : <Signup />
                }
            />

            <Route
                path="/login"
                element={
                    user ? <Navigate to="/dashboard" /> : <Login />
                }
            />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute allowedRoles={['user', 'admin']}>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/unauthorized"
                element={
                    <ProtectedRoute>
                        <Unauthorized />
                    </ProtectedRoute>
                }
            />

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    );
};

const App = () => {
    return (
        <BrowserRouter>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </BrowserRouter>
    );
};

export default App;