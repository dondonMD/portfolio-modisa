import type { NextConfig } from 'next';
import path from 'path';
import fs from 'fs';

// Defensive fix for the Windows path casing issue (see scripts/run-next.js for
// the primary fix, which spawns next from the canonical path). If next is ever
// run directly from a shell whose cwd casing differs from the on-disk casing,
// this alias keeps react/react-dom resolved under one casing so webpack cannot
// bundle two copies of React.
// Note: realpathSync.native() is required — plain realpathSync() preserves the
// input path's casing on Windows and can return the *wrong* case.
const canonicalRoot = fs.realpathSync.native(path.resolve('.'));

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      react: path.join(canonicalRoot, 'node_modules/react'),
      'react-dom': path.join(canonicalRoot, 'node_modules/react-dom'),
    };
    return config;
  },
};

export default nextConfig;
