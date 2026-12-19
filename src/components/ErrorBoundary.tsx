import { Component, type ErrorInfo, type ReactNode } from 'react';
import { SOCIAL_LINKS } from '../data/projects';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Portfolio render error:', error, info.componentStack);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-dmg-canvas text-dmg-ink font-pixel-body flex items-center justify-center p-6">
          <div className="pixel-box max-w-lg w-full p-6 space-y-4">
            <p className="font-pixel text-pixel-xs uppercase text-dmg-ink-secondary">
              DISPLAY ERROR
            </p>
            <h1 className="font-pixel text-pixel-lg text-dmg-ink heading-balance">
              Something went wrong
            </h1>
            <p className="text-body-sm text-dmg-ink-secondary prose-pretty">
              The portfolio hit an unexpected client error while rendering. You
              can reload the page or reach out directly by email.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="pixel-btn pixel-btn--primary"
              >
                Reload Page
              </button>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="pixel-btn"
              >
                Email Me
              </a>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
