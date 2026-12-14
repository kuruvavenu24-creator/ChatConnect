import { WifiOff } from 'lucide-react';
import { Button } from '../../components/common';
import { ErrorView } from './ErrorView';

export function OfflinePage() {
  return (
    <ErrorView
      code="Offline UI Preview"
      icon={WifiOff}
      title="Network Connection Unavailable"
      description="You appear offline. Because ChatConnect persists messages, contacts, and settings locally in browser storage, your workspace remains browsable."
      extraAction={
        <Button variant="secondary" onClick={() => window.location.reload()}>
          Retry Connection
        </Button>
      }
    />
  );
}

export default OfflinePage;
