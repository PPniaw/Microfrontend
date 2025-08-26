<template>
  <div 
    :style="{
      padding: '20px',
      backgroundColor: theme.mode === 'light' ? '#f8f9fa' : '#2d3748',
      borderRadius: '8px',
      border: `2px solid ${theme.primary}`,
      color: theme.text
    }"
  >
    <h3 :style="{ color: theme.primary, marginTop: 0 }">Vue Microfrontend Component</h3>
    <p>This component is loaded from the Vue microfrontend app.</p>
    
    <div style="margin: 20px 0">
      <p>Items: <strong :style="{ color: theme.primary, fontSize: '1.2em' }">{{ items.length }}</strong></p>
      
      <div style="margin-bottom: 15px;">
        <input 
          v-model="newItem"
          type="text" 
          placeholder="Add new item..."
          :style="{
            padding: '8px 12px',
            border: `2px solid ${theme.secondary}`,
            borderRadius: '5px',
            marginRight: '10px',
            backgroundColor: theme.background,
            color: theme.text
          }"
          @keyup.enter="addItem"
        />
        <button 
          @click="addItem"
          :style="{
            backgroundColor: theme.primary,
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            marginRight: '10px',
            borderRadius: '5px',
            cursor: 'pointer'
          }"
        >
          Add Item
        </button>
        <button 
          @click="clearItems"
          :style="{
            backgroundColor: theme.secondary,
            color: 'white',
            border: 'none',
            padding: '10px 15px',
            borderRadius: '5px',
            cursor: 'pointer'
          }"
        >
          Clear All
        </button>
      </div>
      
      <ul v-if="items.length > 0" style="text-align: left; list-style-type: none; padding: 0;">
        <li 
          v-for="(item, index) in items" 
          :key="index"
          :style="{
            padding: '8px 12px',
            margin: '4px 0',
            backgroundColor: theme.mode === 'light' ? '#ffffff' : '#4a5568',
            border: `1px solid ${theme.secondary}`,
            borderRadius: '4px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }"
        >
          <span>{{ item }}</span>
          <button 
            @click="removeItem(index)"
            :style="{
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              padding: '4px 8px',
              borderRadius: '3px',
              fontSize: '0.8em',
              cursor: 'pointer'
            }"
          >
            Remove
          </button>
        </li>
      </ul>
    </div>

    <div style="font-size: 0.9em; opacity: 0.8;">
      <p><strong>Current Theme:</strong> {{ theme.mode }}</p>
      <p><strong>Primary Color:</strong> {{ theme.primary }}</p>
      <p><strong>Port:</strong> 3002</p>
    </div>
  </div>
</template>

<script>
import { ref, reactive, onMounted, onUnmounted } from 'vue';

export default {
  name: 'VueComponentApp',
  props: {
    initialTheme: {
      type: Object,
      default: () => ({
        primary: '#007bff',
        secondary: '#6c757d',
        background: '#ffffff',
        text: '#333333',
        mode: 'light'
      })
    }
  },
  setup(props) {
    const theme = reactive({ ...props.initialTheme });
    const items = ref([]);
    const newItem = ref('');
    let themeSubscription = null;

    const addItem = () => {
      if (newItem.value.trim()) {
        items.value.push(newItem.value.trim());
        newItem.value = '';
      }
    };

    const removeItem = (index) => {
      items.value.splice(index, 1);
    };

    const clearItems = () => {
      items.value = [];
    };

    const handleThemeChange = (event) => {
      if (event.detail && event.detail.themeManager) {
        themeSubscription = event.detail.themeManager.theme$.subscribe(newTheme => {
          Object.assign(theme, newTheme);
        });
        Object.assign(theme, event.detail.themeManager.currentTheme);
      }
    };

    onMounted(() => {
      if (window.themeManager) {
        themeSubscription = window.themeManager.theme$.subscribe(newTheme => {
          Object.assign(theme, newTheme);
        });
        Object.assign(theme, window.themeManager.currentTheme);
      } else {
        window.addEventListener('themeManagerReady', handleThemeChange);
      }
    });

    onUnmounted(() => {
      if (themeSubscription) {
        themeSubscription.unsubscribe();
      }
      window.removeEventListener('themeManagerReady', handleThemeChange);
    });

    return {
      theme,
      items,
      newItem,
      addItem,
      removeItem,
      clearItems
    };
  }
};
</script>