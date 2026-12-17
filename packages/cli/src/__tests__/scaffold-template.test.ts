import {expect} from 'chai';
import fs from 'fs';
import path from 'path';

/** The tests run from the package folder. */
const cliRoot = process.cwd();
const templateDependencies: Record<string, string> = JSON.parse(
  fs.readFileSync(path.join(cliRoot, 'package.json'), 'utf8'),
).config.templateDependencies;

/** The root package.json that `sl scaffold` writes for a monorepo. */
function scaffoldedRootPackage() {
  const template = fs.readFileSync(
    path.join(cliRoot, 'src/generators/scaffold/templates/package.json.tpl'),
    'utf8',
  );
  return JSON.parse(template.replace('<%= name %>', 'test-monorepo'));
}

describe('scaffold root package.json', () => {
  it('moves the LoopBack 7 ranges of LoopBack 8 packages and extensions to the LoopBack 8 version of the table', () => {
    const {overrides} = scaffoldedRootPackage();

    expect(overrides).to.deep.include({
      '@loopback/core@>=7 <9': templateDependencies['@loopback/core'],
      '@loopback/repository@>=8 <10':
        templateDependencies['@loopback/repository'],
      '@loopback/rest@>=15 <17': templateDependencies['@loopback/rest'],
      '@loopback/boot@>=8 <10': templateDependencies['@loopback/boot'],
      '@loopback/context@>=8 <10': templateDependencies['@loopback/context'],
    });
  });

  it('requires npm 11, since npm 10 ignores the root overrides inside a workspace once a lockfile exists', () => {
    const {devEngines} = scaffoldedRootPackage();

    expect(devEngines).to.deep.equal({
      packageManager: {name: 'npm', version: '>=11', onFail: 'error'},
    });
  });

  it('hoists the TypeScript 6 API of the table, so eslint does not load the TypeScript 4 of commitlint', () => {
    const {devDependencies} = scaffoldedRootPackage();

    expect(devDependencies.typescript).to.equal(
      templateDependencies['typescript'],
    );
  });
});
