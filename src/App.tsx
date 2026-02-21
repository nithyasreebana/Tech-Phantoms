import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './router';
import { AuthProvider } from './context/AuthContext';
import { SurveillanceProvider } from './context/SurveillanceContext';
import { CommunicationProvider } from './context/CommunicationContext';

function App() {
  return (
    <BrowserRouter basename={__BASE_PATH__}>
      <AuthProvider>
        <SurveillanceProvider>
          <CommunicationProvider>
            <AppRoutes />
          </CommunicationProvider>
        </SurveillanceProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
