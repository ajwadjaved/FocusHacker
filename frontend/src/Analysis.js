import React from 'react';
import { Box, Flex, Heading, Text, SimpleGrid } from '@chakra-ui/react';
import { analyse, formatDuration } from './stats';

const Panel = ({ title, children }) => (
  <Box bg="white" borderRadius="2xl" p={6} mt={4}>
    <Heading as="h2" size="md" mb={5}>{title}</Heading>
    {children}
  </Box>
);

const Week = ({ days }) => {
  const max = Math.max(...days.map((day) => day.seconds));
  return (
    <Flex gap={{ base: 2, md: 4 }} align="flex-end">
      {days.map((day) => (
        <Box key={day.label} flex="1" textAlign="center">
          <Text fontSize="xs" color="mist.600" h="18px">{day.seconds ? formatDuration(day.seconds) : ''}</Text>
          <Flex h="130px" align="flex-end" bg="mist.50" borderRadius="lg" overflow="hidden">
            <Box w="100%" bg="berry.500" h={`${max ? (day.seconds / max) * 100 : 0}%`} />
          </Flex>
          <Text fontSize="sm" mt={2}>{day.label}</Text>
        </Box>
      ))}
    </Flex>
  );
};

const Analysis = ({ entries }) => {
  const stats = analyse(entries);
  const facts = [
    ['Longest session', formatDuration(stats.longest)],
    ['Day streak', stats.streak],
    ['Best hour', stats.bestHour === null ? '-' : `${String(stats.bestHour).padStart(2, '0')}:00`],
  ];

  return (
    <Box mt={10}>
      <Flex bg="berry.50" borderRadius="2xl" p={6} wrap="wrap" gap={6} justify="space-between" align="flex-end">
        <Box>
          <Text color="berry.700" fontWeight={600}>Focused time</Text>
          <Text fontFamily="heading" fontWeight={700} fontSize="6xl" lineHeight={1}>
            {formatDuration(stats.total)}
          </Text>
        </Box>
        <SimpleGrid columns={3} spacing={6}>
          {facts.map(([label, value]) => (
            <Box key={label}>
              <Text fontSize="sm" color="mist.600">{label}</Text>
              <Text fontFamily="heading" fontWeight={700} fontSize="2xl">{value}</Text>
            </Box>
          ))}
        </SimpleGrid>
      </Flex>

      <Panel title="Last seven days">
        <Week days={stats.week} />
      </Panel>

      <Panel title="Where the time went">
        {stats.tags.length === 0 && <Text color="mist.600">Finish a session and it shows up here.</Text>}
        {stats.tags.map(([tag, seconds]) => (
          <Box key={tag} mb={4}>
            <Flex justify="space-between" mb={1}>
              <Text fontWeight={600}>{tag}</Text>
              <Text color="mist.600">{formatDuration(seconds)}</Text>
            </Flex>
            <Box h="8px" bg="mist.50" borderRadius="full">
              <Box h="100%" w={`${stats.total ? (seconds / stats.total) * 100 : 0}%`} bg="berry.500" borderRadius="full" />
            </Box>
          </Box>
        ))}
      </Panel>
    </Box>
  );
};

export default Analysis;
