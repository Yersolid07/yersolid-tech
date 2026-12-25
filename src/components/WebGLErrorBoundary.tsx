import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  fallback: ReactNode;
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Fallback renders cleanly when WebGL context is unavailable
    console.error('3D scene failed, showing the fallback instead', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

let webglSupport: boolean | null = null;

/** Checked once per page: browsers cap how many WebGL contexts can exist. */
export function isWebGLAvailable(): boolean {
  if (webglSupport !== null) return webglSupport;
  const ctx = document.createElement('canvas').getContext('webgl2');
  webglSupport = Boolean(ctx);
  ctx?.getExtension('WEBGL_lose_context')?.loseContext();
  return webglSupport;
}
