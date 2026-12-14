import { BrowserRouter } from 'react-router-dom';
import { ErrorBoundary, ToastContainer } from './components/common';
import { AppProviders } from './context/AppProviders';
import AppRouter from './routes/AppRouter';

function App() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <BrowserRouter>
          <AppRouter />
          <ToastContainer />
        </BrowserRouter>
      </AppProviders>
    </ErrorBoundary>
  );
}

export default App;
