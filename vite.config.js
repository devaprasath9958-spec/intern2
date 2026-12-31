import os from 'node:os';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/internship-hostel-m-project/',
  plugins: [react()],
  cacheDir: path.join(os.tmpdir(), 'codespark-vite-cache'),
});
