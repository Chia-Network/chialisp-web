// Light code theme in the chia.net brand colors. Each token color is at least 4.5:1 on the background.
const theme = {
  plain: {
    color: '#122957',
    backgroundColor: '#eef0f5',
  },
  styles: [
    {
      types: ['comment', 'prolog', 'doctype', 'cdata'],
      style: { color: '#5f6878', fontStyle: 'italic' },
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
      style: { color: '#1d7a38' },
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
      style: { color: '#1b5fae' },
    },
    {
      types: ['string', 'char', 'attr-value', 'regex', 'url', 'inserted'],
      style: { color: '#095223' },
    },
    {
      // Numbers and hexes must be the same color
      types: ['number', 'hexadecimal', 'boolean', 'constant', 'variable'],
      style: { color: '#7a36e0' },
    },
    {
      types: ['punctuation', 'operator', 'symbol', 'entity'],
      style: { color: '#626a79' },
    },
    {
      types: ['deleted'],
      style: { color: '#b42318' },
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
