/**
 * Compile all Apache-2.0 `@sharablework/connector-*` packages into clean ESM `.js` + `.d.ts` artifacts under
 * each package's `dist/` directory.
 *
 * Usage:
 *   pnpm build:packages
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const ROOT = resolve(import.meta.dirname, '..');
const TSC = join(dirname(require.resolve('typescript/package.json')), 'bin', 'tsc');

export const CONNECTOR_PACKAGES = [
	'connectors/salesforce',
	'connectors/google-sheets',
	'connectors/airtable',
	'connectors/snowflake',
	'connectors/supabase',
] as const;

interface PkgJson {
	name: string;
	version: string;
	publishConfig?: {
		exports?: Record<string, { types?: string; import?: string } | string>;
	};
}

function buildOne(dir: string): void {
	const pkgDir = join(ROOT, dir);
	if (!existsSync(join(pkgDir, 'package.json'))) return;
	const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8')) as PkgJson;
	const distDir = join(pkgDir, 'dist');
	rmSync(distDir, { recursive: true, force: true });

	const tmpConfig = join(pkgDir, '.tsconfig.build.json');
	const config = {
		extends: join(ROOT, 'tsconfig.base.json'),
		compilerOptions: {
			noEmit: false,
			allowImportingTsExtensions: false,
			rewriteRelativeImportExtensions: true,
			rootDir: './src',
			outDir: './dist',
			declaration: true,
			declarationMap: true,
			sourceMap: true,
		},
		include: ['src/**/*.ts'],
		exclude: ['src/**/*.test.ts'],
	};

	writeFileSync(tmpConfig, `${JSON.stringify(config, null, '\t')}\n`);
	try {
		execFileSync(process.execPath, [TSC, '-p', tmpConfig], { stdio: 'inherit', cwd: pkgDir });
	} finally {
		rmSync(tmpConfig, { force: true });
	}

	for (const [subpath, target] of Object.entries(pkg.publishConfig?.exports ?? {})) {
		const files = typeof target === 'string' ? [target] : [target.import, target.types].filter(Boolean);
		for (const f of files as string[]) {
			if (!existsSync(join(pkgDir, f))) {
				throw new Error(`${pkg.name}: missing built export '${subpath}' → ${f}`);
			}
		}
	}
	console.log(`✓ built ${pkg.name}@${pkg.version} (${dir}/dist)`);
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(import.meta.filename)) {
	for (const dir of CONNECTOR_PACKAGES) buildOne(dir);
}
