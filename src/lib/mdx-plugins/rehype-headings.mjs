import { toString } from 'hast-util-to-string';

const literal = (value) => ({
  type: 'Literal',
  value,
  raw: JSON.stringify(value),
});

const property = (name, value) => ({
  type: 'Property',
  key: { type: 'Identifier', name },
  value: literal(value),
  kind: 'init',
  method: false,
  shorthand: false,
  computed: false,
});

/**
 * Adds `export const headings = [{ level, text, id }]` to every MDX file, for
 * the table of contents. Has to run after `rehype-slug`, which sets the ids.
 */
export default function rehypeHeadings() {
  return (tree) => {
    const elements = tree.children
      .filter((node) => node.tagName === 'h2' || node.tagName === 'h3')
      .map((node) => ({
        type: 'ObjectExpression',
        properties: [
          property('level', Number(node.tagName[1])),
          property('text', toString(node)),
          property('id', node.properties.id),
        ],
      }));

    tree.children.push({
      type: 'mdxjsEsm',
      value: '',
      data: {
        estree: {
          type: 'Program',
          sourceType: 'module',
          body: [
            {
              type: 'ExportNamedDeclaration',
              specifiers: [],
              source: null,
              declaration: {
                type: 'VariableDeclaration',
                kind: 'const',
                declarations: [
                  {
                    type: 'VariableDeclarator',
                    id: { type: 'Identifier', name: 'headings' },
                    init: { type: 'ArrayExpression', elements },
                  },
                ],
              },
            },
          ],
        },
      },
    });
  };
}
