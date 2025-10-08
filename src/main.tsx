import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { BrowserRouter } from 'react-router'
import './main.css'
import '@ant-design/v5-patch-for-react-19';
import { Provider } from 'react-redux';
import { store } from './stores/index.ts';
createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
      <Provider store={store}>
         <App />
      </Provider>
    </BrowserRouter>
)
