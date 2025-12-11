import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        host: '0.0.0.0',  // слушает все интерфейсы IPv4 и IPv6
        port: 5173,
        // allowedHosts: ["despairingly-bewitching-shrew.cloudpub.ru"] 
    },
})
