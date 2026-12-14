import { Component } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="page-error">
          <main className="error-main">
            <section className="error-card">
              <div className="empty-state-icon" aria-hidden="true">
                <AlertTriangle size={30} />
              </div>
              <h1>Something went wrong in the UI</h1>
              <p>{this.state.errorMessage}</p>
              <div className="form-actions">
                <button type="button" className="btn-primary" onClick={this.handleReset}>
                  <RotateCcw size={16} aria-hidden="true" /> Try Again
                </button>
                <a href="/" className="btn-secondary">
                  Return Home
                </a>
              </div>
            </section>
          </main>
        </div>
      );
    }

    return this.props.children;
  }
}
