import React, { useEffect, useRef } from 'react';
import { createApp } from 'vue';
import VueComponentApp from './VueComponentApp.vue';

const VueComponent = () => {
  const vueRef = useRef(null);
  const appInstance = useRef(null);

  useEffect(() => {
    if (vueRef.current && !appInstance.current) {
      const theme = {
        primary: '#007bff',
        secondary: '#6c757d',
        background: '#ffffff',
        text: '#333333',
        mode: 'light'
      };

      appInstance.current = createApp(VueComponentApp, { initialTheme: theme });
      appInstance.current.mount(vueRef.current);
    }

    return () => {
      if (appInstance.current) {
        appInstance.current.unmount();
        appInstance.current = null;
      }
    };
  }, []);

  return React.createElement('div', { ref: vueRef });
};

export default VueComponent;