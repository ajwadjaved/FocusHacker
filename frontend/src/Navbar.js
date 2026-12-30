import React from 'react';
import { Flex, Text, Link, IconButton, useColorMode } from '@chakra-ui/react';
import { MoonIcon, SunIcon } from '@chakra-ui/icons';
import { NavLink } from 'react-router-dom';

const tab = {
  px: 4,
  py: 1.5,
  borderRadius: 'full',
  fontWeight: 600,
  color: 'mist.600',
  _hover: { textDecoration: 'none', color: 'ink' },
  sx: { '&.active': { background: 'var(--chakra-colors-berry-50)', color: 'var(--chakra-colors-berry-700)' } },
};

const ThemeButton = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const dark = colorMode === 'dark';
  return (
    <IconButton
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      icon={dark ? <SunIcon /> : <MoonIcon />}
      onClick={toggleColorMode}
      variant="ghost"
      size="sm"
      ml={1}
    />
  );
};

const NavBar = () => (
  <Flex as="nav" align="center" justify="space-between" py={6}>
    <Text fontFamily="heading" fontWeight={700} fontSize="xl">FocusHacker</Text>
    <Flex gap={1} align="center">
      <Link as={NavLink} to="/" end {...tab}>Diary</Link>
      <Link as={NavLink} to="/analysis" {...tab}>Analysis</Link>
      <ThemeButton />
    </Flex>
  </Flex>
);

export default NavBar;
