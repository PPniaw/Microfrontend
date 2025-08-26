import React, { useState, useEffect } from 'react';

const ReactComponent = () => {
  const [theme, setTheme] = useState({
    primary: '#007bff',
    secondary: '#6c757d',
    background: '#ffffff',
    text: '#333333',
    mode: 'light'
  });
  const [count, setCount] = useState(0);

  useEffect(() => {
    const handleThemeChange = (event) => {
      if (event.detail && event.detail.themeManager) {
        const subscription = event.detail.themeManager.theme$.subscribe(newTheme => {
          setTheme(newTheme);
        });
        setTheme(event.detail.themeManager.currentTheme);
        
        return () => subscription.unsubscribe();
      }
    };

    if (window.themeManager) {
      const subscription = window.themeManager.theme$.subscribe(newTheme => {
        setTheme(newTheme);
      });
      setTheme(window.themeManager.currentTheme);
      
      return () => subscription.unsubscribe();
    } else {
      window.addEventListener('themeManagerReady', handleThemeChange);
      
      return () => {
        window.removeEventListener('themeManagerReady', handleThemeChange);
      };
    }
  }, []);

  const incrementCount = () => {
    setCount(prev => prev + 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div style={{
      padding: '20px',
      backgroundColor: theme.mode === 'light' ? '#f8f9fa' : '#2d3748',
      borderRadius: '8px',
      border: `2px solid ${theme.primary}`,
      color: theme.text
    }}>
      <h3 style={{ color: theme.primary, marginTop: 0 }}>React Microfrontend Component</h3>
      <p>This component is loaded from the React microfrontend app.</p>
      
      <div style={{ margin: '20px 0' }}>
        <p>Counter: <strong style={{ color: theme.primary, fontSize: '1.2em' }}>{count}</strong></p>
        <button 
          onClick={incrementCount}
          style={{
            backgroundColor: theme.primary,
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            marginRight: '10px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Increment
        </button>
        <button 
          onClick={resetCount}
          style={{
            backgroundColor: theme.secondary,
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Reset
        </button>
      </div>

      <div style={{ fontSize: '0.9em', opacity: 0.8 }}>
        <p><strong>Current Theme:</strong> {theme.mode}</p>
        <p><strong>Primary Color:</strong> {theme.primary}</p>
        <p><strong>Port:</strong> 3001</p>
      </div>
    </div>
  );
};

export default ReactComponent;