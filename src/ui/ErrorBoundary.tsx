import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { downloadRawBackup, isLoadError } from './errors'
import { Icon } from './Icon'

/** The message shown when a screen fails. `whole`: the app itself failed to start. */
export function ErrorPanel({ error, whole, onRetry, onHome }: { error: unknown; whole?: boolean; onRetry: () => void; onHome?: () => void }) {
  const load = isLoadError(error)
  return (
    <main className="error-page" role="alert">
      <span className="error-icon">
        <Icon name={load ? 'download' : 'info'} size={32} />
      </span>
      <h1>{load ? 'Couldn’t load this page' : whole ? 'METE Learning couldn’t start' : 'Something went wrong on this page'}</h1>
      <p>
        {load
          ? 'Part of the app didn’t download. Check your internet connection and try again.'
          : 'Your progress is safe: it is saved in this browser. Try again, or go back to Home.'}
      </p>
      <div className="settings-buttons">
        <button type="button" className="primary" onClick={onRetry}>
          <Icon name="redo" size={18} /> {whole ? 'Reload' : 'Try again'}
        </button>
        {onHome && (
          <button type="button" className="secondary" onClick={onHome}>
            <Icon name="home" size={18} /> Go to Home
          </button>
        )}
        <button type="button" className="link-button" onClick={() => downloadRawBackup()}>
          <Icon name="download" size={18} /> Download a backup of your progress
        </button>
      </div>
      {!load && error instanceof Error && (
        <details className="error-details">
          <summary>Technical details</summary>
          <code>{error.message}</code>
        </details>
      )}
    </main>
  )
}

interface Props {
  children: ReactNode
  /** Whole-app boundary: retry reloads the page. */
  whole?: boolean
  onHome?: () => void
}

/** Catches errors in a part of the app so the rest keeps working. Reset it by changing its `key`. */
export class ErrorBoundary extends Component<Props, { error: unknown }> {
  state: { error: unknown } = { error: null }

  static getDerivedStateFromError(error: unknown) {
    return { error }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error('METE Learning error:', error, info.componentStack)
  }

  retry = () => {
    // A failed download can't be retried by React (lazy imports cache the failure), so reload the page.
    if (this.props.whole || isLoadError(this.state.error)) window.location.reload()
    else this.setState({ error: null })
  }

  render() {
    if (this.state.error)
      return (
        <ErrorPanel
          error={this.state.error}
          whole={this.props.whole}
          onRetry={this.retry}
          onHome={
            this.props.onHome &&
            (() => {
              this.setState({ error: null })
              this.props.onHome!()
            })
          }
        />
      )
    return this.props.children
  }
}

/** Test switch: throws while localStorage "mete-learning-test-crash" is "1", to check the error page. */
export function CrashTest() {
  let crash = false
  try {
    crash = localStorage.getItem('mete-learning-test-crash') === '1'
  } catch {
    crash = false
  }
  if (crash) throw new Error('Test crash (mete-learning-test-crash is set).')
  return null
}

export function NotFound({ path, onHome, onLibrary }: { path: string; onHome: () => void; onLibrary: () => void }) {
  return (
    <main className="error-page">
      <span className="error-icon">
        <Icon name="search" size={32} />
      </span>
      <h1>Page not found</h1>
      <p>
        There is no page at <code className="error-path">{path}</code>. The link may be mistyped, or the page may have moved.
      </p>
      <div className="settings-buttons">
        <button type="button" className="primary" onClick={onHome}>
          <Icon name="home" size={18} /> Go to Home
        </button>
        <button type="button" className="secondary" onClick={onLibrary}>
          <Icon name="book" size={18} /> Open the Library
        </button>
      </div>
    </main>
  )
}

/** Shown while a part of the app downloads. */
export function Loading({ label = 'Loading…' }: { label?: string }) {
  return (
    <main className="loading-page" aria-busy="true">
      <span className="loading-bar" aria-hidden="true" />
      <p role="status">{label}</p>
    </main>
  )
}
