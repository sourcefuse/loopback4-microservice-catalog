import {expect} from 'chai';
import fs from 'fs';
import path from 'path';

/** The tests run from the package folder. */
const cliRoot = process.cwd();

describe('project tsconfig template', () => {
  it('asks for mocha types only when the project installs @types/mocha', () => {
    const template = fs.readFileSync(
      path.join(cliRoot, 'src/generators/project/templates/tsconfig.json.ejs'),
      'utf8',
    );

    expect(template).to.include(
      `"types": ["node"<% if (project.mocha) { -%>, "mocha"<% } -%>]`,
    );
    expect(template).not.to.include(`"types": ["node", "mocha"]`);
  });
});
