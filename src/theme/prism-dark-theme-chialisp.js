// Dark code theme in the chia.net brand colors. Each token color is at least 4.5:1 on the background.
const theme = {
  plain: {
    color: '#fafbfc',
    backgroundColor: '#161e32',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: { color: '#9aa1ae', fontStyle: 'italic' },
    },
    {
      types: [
        'keyword',
        'builtin',
        'listop',
        'quotes',
        'atrule',
        'selector',
        'important',
      ],
      style: { color: '#4ebc6d' },
    },
    {
      types: [
        'function',
        'car',
        'class-name',
        'tag',
        'attr-name',
        'property',
        'title',
      ],
      style: { color: '#7fb0ff' },
    },
    {
      types: ['string', 'char', 'attr-value', 'regex', 'url', 'inserted'],
      style: { color: '#8bd4a0' },
    },
    {
      // Numbers and hexes must be the same color
      types: ['number', 'hexadecimal', 'boolean', 'constant', 'variable'],
      style: { color: '#c4a5ff' },
    },
    {
      types: ['punctuation', 'operator', 'symbol', 'entity'],
      style: { color: '#b8bdc9' },
    },
    {
      types: ['deleted'],
      style: { color: '#ff8a80' },
    },
    {
      types: ['bold'],
      style: { fontWeight: '600' },
    },
    {
      types: ['italic'],
      style: { fontStyle: 'italic' },
    },
  ],
};

module.exports = theme;
