import React, { Component } from 'react';

export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { error: null };
    }

    // Must be spelled EXACTLY like this
    static getDerivedStateFromError(error) {
        return { error };
    }

    componentDidCatch(error, errorInfo) {
        console.log("Error caught in boundary:", error, errorInfo);
        // optional: log to server
    }

    render() {
        if (this.state.error) {
            return <div>Error occurred</div>;
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
