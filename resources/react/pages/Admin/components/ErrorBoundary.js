import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('Error Boundary:', error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div class="p-3">
                    <div className="alert alert-danger">
                        <h4>Ha ocurrido un error</h4>
                        <p>Por favor, recarga la página o contacta al administrador.</p>
                        <details>
                            <summary>Detalles del error</summary>
                            <pre>{this.state.error?.toString()}</pre>
                        </details>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;