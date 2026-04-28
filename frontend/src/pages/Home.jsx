
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    // Si no está autenticado, lo mandamos al login
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }

    // Redirección específica para el Jefe de Cuadrilla
    if (user?.rol === 'jefe_cuadrilla' || user?.rol === 'administrador') {
      navigate('/gestion-jornada');
    } else {
      // Otros roles (ej. voluntarios) van a asistencias
      navigate('/asistencias');
    }
  }, [user, isAuthenticated, navigate]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
      <p>Redirigiendo a tu panel de TECHO...</p>
    </div>
  );
};

export default Home;