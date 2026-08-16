// Wrapper that fixes the Windows path-casing bug for every `next` subcommand
// (dev, build, start, ...).
//
// When the project lives under a directory whose letter case differs from what
// the shell reports (e.g. the folder is "GitHub" but bash's $PWD says "Github"),
// Node treats the two casings as different module cache keys. Webpack then
// bundles the same file twice under two path casings, which manifests as
// "There are multiple modules with names that only differ in casing", two
// copies of React ("Invalid hook call" / "Cannot read properties of null"),
// and 500 errors when prerendering.
//
// Fix: resolve the true on-disk casing (realpathSync.native) and spawn the
// `next` CLI with that directory as cwd and the bash PWD env var removed, so
// every module resolves under a single, consistent path casing.
//
// IMPORTANT: do not use require.resolve() to locate the next CLI here — it
// resolves relative to this script's cwd and would hand the child an
// incorrectly-cased entry path, re-poisoning the whole module graph. Build the
// path from the canonical root instead.
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const canonicalRoot = fs.realpathSync.native(path.resolve('.'));
const env = { ...process.env };
delete env.PWD;

const nextCli = path.join(canonicalRoot, 'node_modules', 'next', 'dist', 'bin', 'next');
const result = spawnSync(process.execPath, [nextCli, ...process.argv.slice(2)], {
  cwd: canonicalRoot,
  env,
  stdio: 'inherit',
});

process.exit(result.status ?? 1);
