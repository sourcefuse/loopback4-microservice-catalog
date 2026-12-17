import {expect} from 'chai';
import fs from 'fs';
import path from 'path';

/** The tests run from the package folder. */
const cliRoot = process.cwd();
const repoRoot = path.join(cliRoot, '..', '..');
const templateDependencies: Record<string, string> = JSON.parse(
  fs.readFileSync(path.join(cliRoot, 'package.json'), 'utf8'),
).config.templateDependencies;

/** The version of every package of the repo, by name. */
function workspaceVersions(): Record<string, string> {
  const versions: Record<string, string> = {};
  for (const dir of ['packages', 'services']) {
    for (const name of fs.readdirSync(path.join(repoRoot, dir))) {
      const file = path.join(repoRoot, dir, name, 'package.json');
      if (!fs.existsSync(file)) continue;
      const pkg = JSON.parse(fs.readFileSync(file, 'utf8'));
      versions[pkg.name] = pkg.version;
    }
  }
  return versions;
}

const major = (version: string) => Number(/\d+/.exec(version)?.[0]);

describe('templateDependencies', () => {
  it('has a version for every package', () => {
    const empty = Object.keys(templateDependencies).filter(
      name => !templateDependencies[name],
    );
    expect(empty).to.deep.equal([]);
  });

  it('generates projects on LoopBack 8, compiled by TypeScript 7', () => {
    expect(templateDependencies['@loopback/core']).to.match(/^\^8\./);
    expect(templateDependencies['loopback4-helmet']).to.match(/^\^10\./);
    expect(templateDependencies['typescript']).to.equal(
      'npm:@typescript/typescript6@~6.0.2',
    );
    expect(templateDependencies['@typescript/native']).to.equal(
      'npm:typescript@~7.0.2',
    );
  });

  it('installs the TypeScript 7 compiler next to @loopback/build in generated projects', () => {
    const template = fs.readFileSync(
      path.join(cliRoot, 'src/generators/project/templates/package.json.ejs'),
      'utf8',
    );
    expect(template).to.include(
      `"@typescript/native": "<%= project.dependencies['@typescript/native'] -%>"`,
    );
  });

  it('points every @sourceloop package of the repo at its current or next major', () => {
    const versions = workspaceVersions();
    const behind = Object.keys(templateDependencies)
      .filter(name => name.startsWith('@sourceloop/') && versions[name])
      .filter(name => {
        const row = major(templateDependencies[name]);
        const current = major(versions[name]);
        return row !== current && row !== current + 1;
      })
      .map(
        name => `${name}: ${templateDependencies[name]} (${versions[name]})`,
      );
    expect(behind).to.deep.equal([]);
  });

  it('gives generated projects the same Node.js range as the CLI', () => {
    const range = JSON.parse(
      fs.readFileSync(path.join(cliRoot, 'package.json'), 'utf8'),
    ).engines.node;
    for (const name of ['package.json.ejs', 'package.plain.json.ejs']) {
      const template = fs.readFileSync(
        path.join(cliRoot, 'src/generators/project/templates', name),
        'utf8',
      );
      expect(template, name).to.include(`"node": "${range}"`);
    }
  });
});
