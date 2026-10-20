import { Component } from 'react';

export default class GlobalErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('[GlobalErrorBoundary]', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
          <div className="w-full max-w-3xl rounded-2xl border border-red-500/30 bg-gray-900 shadow-[0_0_60px_-15px_rgba(239,68,68,0.25)] p-8">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🚨</span>
              <h1 className="text-xl font-bold text-red-400 tracking-wide uppercase">
                Runtime Crash Detected
              </h1>
            </div>

            <div className="rounded-xl border border-red-500/20 bg-red-950/30 p-5 mb-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-red-300 mb-2">
                Error
              </p>
              <pre className="text-sm text-red-200 whitespace-pre-wrap break-words font-mono leading-relaxed">
                {this.state.error?.toString() ?? 'Unknown error'}
              </pre>
            </div>

            {this.state.errorInfo?.componentStack && (
              <div className="rounded-xl border border-gray-700/50 bg-gray-800/50 p-5 mb-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">
                  Component Stack
                </p>
                <pre className="text-xs text-gray-300 whitespace-pre-wrap break-words font-mono leading-relaxed max-h-72 overflow-y-auto">
                  {this.state.errorInfo.componentStack}
                </pre>
              </div>
            )}

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 rounded-lg bg-red-500/20 border border-red-500/40 px-5 py-2.5 text-sm font-semibold text-red-300 transition-colors hover:bg-red-500/30 hover:text-red-200"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
