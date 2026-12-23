import { Component } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './styles.css';
import App from './App.jsx';

class Safe extends Component {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  render() {
    if (!this.state.broken) return this.props.children;
    return <div className="wrap sec"><h1>Something went wrong</h1><p className="sub">Please reload the page.</p><button className="btn" onClick={() => location.reload()}>Reload</button></div>;
  }
}
createRoot(document.getElementById('root')).render(<Safe><BrowserRouter><App /></BrowserRouter></Safe>);
