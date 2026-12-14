import { ShieldBan } from 'lucide-react';
import { ErrorView } from './ErrorView';

export function ForbiddenPage() {
  return (
    <ErrorView
      code="403 Access Denied"
      icon={ShieldBan}
      title="Access Restricted"
      description="You do not have permission in this simulated session to view that resource. Sign in or return to your workspace."
    />
  );
}

export default ForbiddenPage;
