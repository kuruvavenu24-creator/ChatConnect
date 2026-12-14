import { Compass } from 'lucide-react';
import { ErrorView } from './ErrorView';

export function NotFoundPage() {
  return (
    <ErrorView
      code="404 Not Found"
      icon={Compass}
      title="Page Not Found"
      description="The route you requested does not exist in ChatConnect or may have moved."
    />
  );
}

export default NotFoundPage;
