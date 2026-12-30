import React from 'react';
import { Box, Flex, Heading, Text, SimpleGrid, Stat, StatLabel, StatNumber } from '@chakra-ui/react';
import { analyse, formatDuration } from './stats';

const Bar = ({ label, seconds, max }) => (
  <Flex align="center" gap={3} mb={2}>
    <Text w="110px" fontSize="sm" noOfLines={1}>{label}</Text>
    <Box flex="1" bg="blackAlpha.100" borderRadius="full" h="12px">
      <Box w={`${max ? (seconds / max) * 100 : 0}%`} h="100%" bg="pink.500" borderRadius="full" />
    </Box>
    <Text w="70px" fontSize="sm" textAlign="right">{seconds ? formatDuration(seconds) : '-'}</Text>
  </Flex>
);

const Analysis = ({ entries }) => {
  const stats = analyse(entries);
  const cards = [
    ['Focused time', formatDuration(stats.total)],
    ['Longest session', formatDuration(stats.longest)],
    ['Day streak', stats.streak],
    ['Best hour', stats.bestHour === null ? '-' : `${String(stats.bestHour).padStart(2, '0')}:00`],
  ];
  const weekMax = Math.max(...stats.week.map((day) => day.seconds));

  return (
    <Box width={{ base: '94%', md: '60%' }} margin="0 auto" bg="white" color="black" borderRadius="md" p={4} mb={12}>
      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={3} mb={6}>
        {cards.map(([label, value]) => (
          <Stat key={label} borderWidth="1px" borderRadius="md" p={3}>
            <StatLabel>{label}</StatLabel>
            <StatNumber>{value}</StatNumber>
          </Stat>
        ))}
      </SimpleGrid>
      <Heading as="h2" size="sm" mb={3}>Last seven days</Heading>
      {stats.week.map((day) => <Bar key={day.label} {...day} max={weekMax} />)}
      <Heading as="h2" size="sm" mt={6} mb={3}>Where the time went</Heading>
      {stats.tags.length ? (
        stats.tags.map(([tag, seconds]) => <Bar key={tag} label={tag} seconds={seconds} max={stats.tags[0][1]} />)
      ) : (
        <Text>Finish a session and it shows up here.</Text>
      )}
    </Box>
  );
};

export default Analysis;
