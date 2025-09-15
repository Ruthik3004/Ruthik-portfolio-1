import dyadComponentTagger from '@dyad-sh/react-vite-component-tagger';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [dyadComponentTagger(), react()],
  resolve: {
    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
    alias: {
      '@': path.resolve(__dirname, './src'),
      'vaul@1.1.2': 'vaul',
      'sonner@2.0.3': 'sonner',
      'recharts@2.15.2': 'recharts',
      'react-resizable-panels@2.1.7': 'react-resizable-panels',
      'react-hook-form@7.55.0': 'react-hook-form',
      'react-day-picker@8.10.1': 'react-day-picker',
      'next-themes@0.4.6': 'next-themes',
      'lucide-react@0.487.0': 'lucide-react',
      'input-otp@1.4.2': 'input-otp',
      'embla-carousel-react@8.6.0': 'embla-carousel-react',
      'cmdk@1.1.1': 'cmdk',
      'class-variance-authority@0.7.1': 'class-variance-authority',
      '@radix-ui/react-tooltip@1.1.8': '@radix-ui/react-tooltip',
      '@radix-ui/react-toggle@1.1.2': '@radix-ui/react-toggle',
      '@radix-ui/react-toggle-group@1.1.2': '@radix-ui/react-toggle-group',
      '@radix-ui/react-tabs@1.1.3': '@radix-ui/react-tabs',
      '@radix-ui/react-switch@1.1.3': '@radix-ui/react-switch',
      '@radix-ui/react-slot@1.1.2': '@radix-ui/react-slot',
      '@radix-ui/react-slider@1.2.3': '@radix-ui/react-slider',
      '@radix-ui/react-separator@1.1.2': '@radix-ui/react-separator',
      '@radix-ui/react-select@2.1.6': '@radix-ui/react-select',
      '@radix-ui/react-scroll-area@1.2.3': '@radix-ui/react-scroll-area',
      '@radix-ui/react-radio-group@1.2.3': '@radix-ui/react-radio-group',
      '@radix-ui/react-progress@1.1.2': '@radix-ui/react-progress',
      '@radix-ui/react-popover@1.1.6': '@radix-ui/react-popover',
      '@radix-ui/react-navigation-menu@1.2.5': '@radix-ui/react-navigation-menu',
      '@radix-ui/react-menubar@1.1.6': '@radix-ui/react-menubar',
      '@radix-ui/react-label@2.1.2': '@radix-ui/react-label',
      '@radix-ui/react-hover-card@1.1.6': '@radix-ui/react-hover-card',
      '@radix-ui/react-dropdown-menu@2.1.6': '@radix-ui/react-dropdown-menu',
      '@radix-ui/react-dialog@1.1.6': '@radix-ui/react-dialog',
      '@radix-ui/react-context-menu@2.2.6': '@radix-ui/react-context-menu',
      '@radix-ui/react-collapsible@1.1.3': '@radix-ui/react-collapsible',
      '@radix-ui/react-checkbox@1.1.4': '@radix-ui/react-checkbox',
      '@radix-ui/react-avatar@1.1.3': '@radix-ui/react-avatar',
      '@radix-ui/react-aspect-ratio@1.1.2': '@radix-ui/react-aspect-ratio',
      '@radix-ui/react-alert-dialog@1.1.6': '@radix-ui/react-alert-dialog',
      '@radix-ui/react-accordion@1.2.3': '@radix-ui/react-accordion',

      // Figma assets
      'figma:asset/dd868d455ac01e09154a2f2e891b1ab14cd3f2dc.png': path.resolve(__dirname, './src/assets/dd868d455ac01e09154a2f2e891b1ab14cd3f2dc.png'),
      'figma:asset/c2d10dd85cc31ef80530cd2faeb9197aed804496.png': path.resolve(__dirname, './src/assets/c2d10dd85cc31ef80530cd2faeb9197aed804496.png'),
      'figma:asset/a19019561b2ffe62da27c35004f8014d92aad699.png': path.resolve(__dirname, './src/assets/a19019561b2ffe62da27c35004f8014d92aad699.png'),
      'figma:asset/919e82fb489495d75646ffa710c0ff468f9ced91.png': path.resolve(__dirname, './src/assets/919e82fb489495d75646ffa710c0ff468f9ced91.png'),
      'figma:asset/8db1a737ae5d9914a8bd2104b65a22a9fc45e6e9.png': path.resolve(__dirname, './src/assets/8db1a737ae5d9914a8bd2104b65a22a9fc45e6e9.png'),
      'figma:asset/89f8278c2581ec9383bb1b5baac1099bb7cad226.png': path.resolve(__dirname, './src/assets/89f8278c2581ec9383bb1b5baac1099bb7cad226.png'),
      'figma:asset/365008c4d44ee1bc83205cb536564f877f1e4fec.png': path.resolve(__dirname, './src/assets/365008c4d44ee1bc83205cb536564f877f1e4fec.png'),
      'figma:asset/3422f4b42369a40ac648f1a904e2b24f34075d32.png': path.resolve(__dirname, './src/assets/3422f4b42369a40ac648f1a904e2b24f34075d32.png'),
      'figma:asset/2ff121a3ed8f16b771a6d3df6fe2137f4c06324c.png': path.resolve(__dirname, './src/assets/2ff121a3ed8f16b771a6d3df6fe2137f4c06324c.png'),
      'figma:asset/28e742897efcf48a8f738df995718f40b4a1e579.png': path.resolve(__dirname, './src/assets/28e742897efcf48a8f738df995718f40b4a1e579.png'),
      'figma:asset/17c9fd6d35705e41267858e2795e0f6faa35cf96.png': path.resolve(__dirname, './src/assets/17c9fd6d35705e41267858e2795e0f6faa35cf96.png'),
      '../assets/quadrant_overview_video.png': path.resolve(__dirname, './src/assets/quadrant_overview_video.png'), 
      '../assets/bhaskar_birthday_video.png': path.resolve(__dirname, './src/assets/bhaskar_birthday_video.png'), 
      '../assets/quadrant_tech_overview.png': path.resolve(__dirname, './src/assets/quadrant_tech_overview.png'), 
      '../assets/music_video_edit.png': path.resolve(__dirname, './src/assets/music_video_edit.png'), // New asset
    },
  },
  build: {
    target: 'esnext',
    outDir: 'dist', // Explicitly setting to 'dist'
  },
  server: {
    port: 3000,
    open: true,
  },
});