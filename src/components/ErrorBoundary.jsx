import { Component } from 'react';

/**
 * 簡易 Error Boundary：捕捉子樹錯誤，避免整頁白畫面
 */
export class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', textAlign: 'center', color: '#6b6b6b' }}>
          <p>發生錯誤，請重新整理頁面。</p>
          {this.state.error && (
            <pre style={{ fontSize: '0.75rem', marginTop: '1rem', overflow: 'auto' }}>
              {this.state.error.message}
            </pre>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
