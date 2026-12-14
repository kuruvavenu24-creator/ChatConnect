import { AlertOctagon } from 'lucide-react';
import { Button } from '../../components/common';
import { ErrorView } from './ErrorView';

export function ServerErrorPage() {
  return (
    <ErrorView
      code="500 Interface Error"
      icon={AlertOctagon}
      title="Unexpected Application State"
      description="An unexpected frontend state error interrupted rendering. Refresh the view or return to your dashboard safely."
      extraAction={
        <Button variant="secondary" onClick={() => window.location.reload()}>
          Reload App
        </Button>
      }
    />
  );
}

export default ServerErrorPage;
