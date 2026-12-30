import React, { useState, useEffect } from 'react';
import { Box, Flex, Input, Button, Text } from '@chakra-ui/react';

import { motion } from 'framer-motion';

const pop = { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.3 } };

const clock = (total) =>
  `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;

const field = {
  variant: 'flushed',
  borderColor: 'mist.200',
  focusBorderColor: 'berry.500',
  _placeholder: { color: 'mist.600' },
};

const Timer = ({ onFinish }) => {
  const [task, setTask] = useState('');
  const [tag, setTag] = useState('');
  const [active, setActive] = useState(false);
  // Time banked before the last pause, and when the current stretch began.
  // Reading the clock, not counting ticks, keeps time right in a background tab.
  const [banked, setBanked] = useState(0);
  const [startedAt, setStartedAt] = useState(null);
  const [now, setNow] = useState(0);

  const running = startedAt !== null;
  const elapsed = Math.floor((banked + (running ? Math.max(0, now - startedAt) : 0)) / 1000);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    document.title = active ? `${clock(elapsed)} · ${task}` : 'FocusHacker';
  }, [active, elapsed, task]);

  const resume = () => {
    const at = Date.now();
    setNow(at);
    setStartedAt(at);
  };

  const start = (event) => {
    event.preventDefault();
    if (!task.trim()) return;
    setActive(true);
    setBanked(0);
    resume();
  };

  const pause = () => {
    setBanked(banked + Date.now() - startedAt);
    setStartedAt(null);
  };

  const finish = () => {
    const name = tag.trim().replace(/^@+/, '');
    const seconds = Math.floor((banked + (running ? Date.now() - startedAt : 0)) / 1000);
    onFinish({ entry: task.trim(), tag: name ? `@${name}` : 'No tag', time_taken: clock(seconds) });
    setActive(false);
    setStartedAt(null);
    setBanked(0);
    setTask('');
    setTag('');
  };

  if (active) {
    return (
      <Box as={motion.div} {...pop} key="running" bg="stage" color="white" borderRadius="3xl" px={{ base: 6, md: 10 }} py={10} textAlign="center">
        <Text color="berry.200" fontWeight={600}>{running ? 'Focusing on' : 'Paused'}</Text>
        <Text fontSize="xl" mt={1}>{task}</Text>
        <Text
          role="timer"
          fontFamily="heading"
          fontWeight={700}
          fontSize={{ base: '7xl', md: '9xl' }}
          lineHeight={1.1}
          my={4}
          opacity={running ? 1 : 0.55}
          sx={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {clock(elapsed)}
        </Text>
        <Flex justify="center" gap={3}>
          <Button
            size="lg"
            variant="outline"
            color="white"
            borderColor="whiteAlpha.500"
            _hover={{ bg: 'whiteAlpha.200' }}
            onClick={running ? pause : resume}
          >
            {running ? 'Pause' : 'Continue'}
          </Button>
          <Button size="lg" bg="berry.500" color="white" _hover={{ bg: 'berry.600' }} onClick={finish}>
            Finish
          </Button>
        </Flex>
      </Box>
    );
  }

  return (
    <Box as={motion.form} {...pop} key="idle" onSubmit={start} bg="surface" borderRadius="3xl" px={{ base: 6, md: 10 }} py={10}>
      <Input
        {...field}
        aria-label="Task"
        placeholder="What do you want to focus on?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        fontFamily="heading"
        fontSize={{ base: 'xl', md: '3xl' }}
        h="auto"
        pb={3}
      />
      <Flex mt={6} gap={4} align="center">
        <Input
          {...field}
          aria-label="Tag"
          placeholder="Tag, e.g. study"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
          maxW="220px"
        />
        <Button
          type="submit"
          size="lg"
          ml="auto"
          px={10}
          bg="berry.500"
          color="white"
          _hover={{ bg: 'berry.600', _disabled: { bg: 'berry.500' } }}
          isDisabled={!task.trim()}
        >
          Start
        </Button>
      </Flex>
    </Box>
  );
};

export default Timer;
