/**
 * Publish Apache-2.0 `@sharablework/connector-*` packages to npmjs or GitHub Packages.
 *
 * Idempotent: checks `npm view <name>@<version> version` first and skips any version already published.
 *
 * Usage:
 *   pnpm publish:packages --dry-run
 *   pnpm publish:packages --tag latest --provenance
 *   pnpm publish:packages --registry https://npm.pkg.github.com
 *   pnpm publish:packages --set-version 0.2.0 --dry-run
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { CONNECTOR_PACKAGES } from './build-packages.ts';

const ROOT = resolve(import.meta.dirname, '..');

function isPublished(name: string, version: string, registry: string): boolean {
	try {
		const out = execFileSync('npm', ['view', `${name}@${version}`, 'version', `--registry=${registry}`], {
			stdio: ['ignore', 'pipe', 'ignore'],
			encoding: 'utf8',
		}).trim();
		return out === version;
	} catch {
		return false;
	}
}

function setVersions(version: string, dirs: readonly string[]): void {
	if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) {
		throw new Error(`Invalid semver version: '${version}'`);
	}
	for (const dir of dirs) {
		const file = join(ROOT, dir, 'package.json');
		if (!existsSync(file)) continue;
		const pkg = JSON.parse(readFileSync(file, 'utf8')) as { name: string; version: string };
		pkg.version = version;
		writeFileSync(file, `${JSON.stringify(pkg, null, '\t')}\n`);
		console.log(`• set ${pkg.name} → ${version}`);
	}
}

function main(): void {
	const { values } = parseArgs({
		options: {
			tag: { type: 'string', default: 'latest' },
			registry: { type: 'string', default: 'https://registry.npmjs.org' },
			'dry-run': { type: 'boolean', default: false },
			provenance: { type: 'boolean', default: false },
			'set-version': { type: 'string' },
		},
	});
	const registry = values.registry.replace(/\/+$/, '');
	const isNpmjs = registry === 'https://registry.npmjs.org';
	const selected = CONNECTOR_PACKAGES.filter((dir) => existsSync(join(ROOT, dir, 'package.json')));

	if (values['set-version']) {
		setVersions(values['set-version'].replace(/^v/, ''), selected);
	}

	let published = 0;
	let skipped = 0;

	for (const dir of selected) {
		const pkgDir = join(ROOT, dir);
		const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8')) as {
			name: string;
			version: string;
			private?: boolean;
		};
		if (pkg.private) {
			console.log(`- skipping private package ${pkg.name}`);
			skipped++;
			continue;
		}
		if (!values['dry-run'] && isPublished(pkg.name, pkg.version, registry)) {
			console.log(`- skipping ${pkg.name}@${pkg.version} (already published on ${registry})`);
			skipped++;
			continue;
		}
		const args = [
			'publish',
			'--access',
			'public',
			'--tag',
			values.tag,
			'--registry',
			registry,
			'--no-git-checks',
			...(values.provenance && isNpmjs ? ['--provenance'] : []),
			...(values['dry-run'] ? ['--dry-run'] : []),
		];
		console.log(`→ pnpm ${args.join(' ')} (${pkg.name}@${pkg.version})`);
		execFileSync('pnpm', args, { cwd: pkgDir, stdio: 'inherit' });
		published++;
	}

	console.log(`Done: ${published} ${values['dry-run'] ? 'dry-run checked' : 'published'}, ${skipped} skipped.`);
}

main();
