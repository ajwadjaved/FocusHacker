import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    body: 'Figtree, system-ui, sans-serif',
    heading: '"Bricolage Grotesque", Figtree, system-ui, sans-serif',
  },
  colors: {
    plum: { 500: '#4a2c4f', 800: '#2b1b2e' },
    berry: { 200: '#efb3cc', 500: '#c2346b', 600: '#a62a5a', 700: '#86204a' },
  },
  config: { initialColorMode: 'system', useSystemColorMode: false },
  // Each of these has a light and a dark value, so components need no mode checks.
  semanticTokens: {
    colors: {
      ink: { default: '#2b1b2e', _dark: '#f4eaf0' },
      surface: { default: '#ffffff', _dark: '#261b2b' },
      stage: { default: '#2b1b2e', _dark: '#382339' },
      'mist.50': { default: '#f8f3f5', _dark: '#19111d' },
      'mist.200': { default: '#e8dbe2', _dark: '#45334a' },
      'mist.600': { default: '#75657a', _dark: '#b4a1b8' },
      'berry.50': { default: '#fbeaf1', _dark: '#45213a' },
      'berry.700': { default: '#86204a', _dark: '#ffb3d0' },
    },
  },
  styles: { global: { body: { bg: 'mist.50', color: 'ink', transition: 'background-color .3s, color .3s' } } },
  components: {
    Button: { baseStyle: { borderRadius: 'full', fontWeight: 600 } },
  },
});

export default theme;
