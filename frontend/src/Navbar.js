import React from 'react';
import { Flex, Text, Link } from '@chakra-ui/react';
import { NavLink } from 'react-router-dom';

const tab = {
  px: 4,
  py: 1.5,
  borderRadius: 'full',
  fontWeight: 600,
  color: 'mist.600',
  _hover: { textDecoration: 'none', color: 'plum.800' },
  sx: { '&.active': { background: 'var(--chakra-colors-berry-50)', color: 'var(--chakra-colors-berry-700)' } },
};

const NavBar = () => (
  <Flex as="nav" align="center" justify="space-between" py={6}>
    <Text fontFamily="heading" fontWeight={700} fontSize="xl">FocusHacker</Text>
    <Flex gap={1}>
      <Link as={NavLink} to="/" end {...tab}>Diary</Link>
      <Link as={NavLink} to="/analysis" {...tab}>Analysis</Link>
    </Flex>
  </Flex>
);

export default NavBar;
