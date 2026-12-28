import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

interface PackageManifest {
  main?: string;
  exports?: { '.': Record<string, string> };
}

function readRootPackageJson() {
  const packageJsonPath = join(import.meta.dirname, '..', 'package.json');
  return JSON.parse(readFileSync(packageJsonPath, 'utf8')) as PackageManifest;
}

describe('root package manifest', () => {
  const { main, exports } = readRootPackageJson();
  const entry = exports?.['.'] ?? {};

  it('lets CommonJS require() the ESM build on Node with require(esm) support (#220)', () => {
    // require() matches "exports" with the conditions ["node", "require", "module-sync"];
    // without "module-sync" the package fails to load with ERR_PACKAGE_PATH_NOT_EXPORTED.
    expect(entry.import).toBe('./dist/index.js');
    expect(entry['module-sync']).toBe(entry.import);
  });

  it('lists "types" first so TypeScript resolves the declarations in every module mode', () => {
    expect(Object.keys(entry)[0]).toBe('types');
    expect(entry.types).toBe('./dist/index.d.ts');
  });

  it('points "main" at the same entry point as "exports"', () => {
    expect(`./${main}`).toBe(entry.import);
  });
});
