// scripts/analyze.mjs — build with bundle visualizer enabled
import { execSync } from 'node:child_process';
execSync('npx tsc && npx vite build --config vite.config.analyze.mts', { stdio: 'inherit' });