import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  fonts: {
    body: 'Figtree, system-ui, sans-serif',
    heading: '"Bricolage Grotesque", Figtree, system-ui, sans-serif',
  },
  colors: {
    plum: { 500: '#4a2c4f', 800: '#2b1b2e' },
    berry: { 50: '#fbeaf1', 200: '#efb3cc', 500: '#c2346b', 600: '#a62a5a', 700: '#86204a' },
    mist: { 50: '#f8f3f5', 200: '#e8dbe2', 600: '#75657a' },
  },
  styles: { global: { body: { bg: 'mist.50', color: 'plum.800' } } },
  components: {
    Button: { baseStyle: { borderRadius: 'full', fontWeight: 600 } },
  },
});

export default theme;
