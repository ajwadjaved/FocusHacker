import React, { useState } from 'react';
import {
  Box, Flex, Heading, Text, Modal, ModalOverlay, ModalContent, ModalHeader, ModalBody,
  ModalFooter, ModalCloseButton, FormControl, FormLabel, Input, Textarea, Button,
} from '@chakra-ui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { updateEntry, deleteEntry } from './api';
import { toSeconds, formatDuration } from './stats';

const dayName = (iso) => {
  if (!iso) return 'Earlier';
  const date = new Date(iso);
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(date).setHours(0, 0, 0, 0)) / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  return date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
};

// Newest first, one group per day.
const groupByDay = (entries) => {
  const days = new Map();
  [...entries].reverse().forEach((entry) => {
    const day = dayName(entry.created_at);
    days.set(day, [...(days.get(day) || []), entry]);
  });
  return [...days];
};

const Entry = ({ entry, onClick }) => (
  <Flex
    as="button"
    data-testid="entry"
    onClick={onClick}
    w="100%"
    textAlign="left"
    align="center"
    gap={3}
    px={5}
    py={4}
    borderTopWidth="1px"
    borderColor="mist.200"
    transition="background .2s"
    _hover={{ bg: 'berry.50' }}
  >
    <Box flex="1" minW={0}>
      <Text fontWeight={600}>{entry.entry}</Text>
      {entry.description && entry.description !== 'No Description' && (
        <Text fontSize="sm" color="mist.600" noOfLines={1}>{entry.description}</Text>
      )}
    </Box>
    {entry.tag && entry.tag !== 'No tag' && (
      <Text fontSize="sm" color="berry.700" bg="berry.50" borderRadius="full" px={3}>{entry.tag}</Text>
    )}
    <Text minW="64px" textAlign="right" sx={{ fontVariantNumeric: 'tabular-nums' }}>{entry.time_taken}</Text>
  </Flex>
);

const CompletedEntries = ({ entries, onSaved }) => {
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const change = (field) => (e) => setEditing({ ...editing, [field]: e.target.value });

  const [confirming, setConfirming] = useState(false);

  // The stored "No tag" and "No Description" fillers show as empty fields.
  const open = (entry) => {
    setError('');
    setConfirming(false);
    setEditing({
      ...entry,
      tag: entry.tag === 'No tag' ? '' : entry.tag,
      description: entry.description === 'No Description' ? '' : entry.description,
    });
  };

  const remove = async () => {
    if (!confirming) {
      setConfirming(true);
      return;
    }
    try {
      await deleteEntry(editing.id);
      setEditing(null);
      await onSaved();
    } catch {
      setError('Could not delete. Check that the Django server is running.');
    }
  };

  const save = async (event) => {
    event.preventDefault();
    try {
      const { id, entry, tag, description, time_taken } = editing;
      await updateEntry(id, {
        entry, tag: tag || 'No tag', description: description || 'No Description', time_taken,
      });
      setEditing(null);
      await onSaved();
    } catch {
      setError('Could not save. Check that the Django server is running.');
    }
  };

  if (!entries.length) {
    return <Text mt={10} textAlign="center" color="mist.600">Your finished sessions will appear here.</Text>;
  }

  return (
    <Box mt={10}>
      {groupByDay(entries).map(([day, list]) => (
        <Box key={day} mb={8} as={motion.div} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <Flex justify="space-between" align="baseline" mb={3} px={1}>
            <Heading as="h2" size="md">{day}</Heading>
            <Text color="mist.600">
              {formatDuration(list.reduce((sum, e) => sum + toSeconds(e.time_taken), 0))}
            </Text>
          </Flex>
          <Box bg="surface" borderRadius="2xl" overflow="hidden" sx={{ '& > div:first-of-type > button': { borderTopWidth: 0 } }}>
            <AnimatePresence initial={false}>
            {list.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0, x: -40 }}
                style={{ overflow: 'hidden' }}
              >
                <Entry entry={entry} onClick={() => open(entry)} />
              </motion.div>
            ))}
            </AnimatePresence>
          </Box>
        </Box>
      ))}

      <Modal isOpen={editing !== null} onClose={() => setEditing(null)}>
        <ModalOverlay bg="blackAlpha.500" />
        {editing && (
          <ModalContent as="form" onSubmit={save} bg="surface" borderRadius="2xl" mx={4}>
            <ModalHeader>Edit session</ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <FormControl mb={4}>
                <FormLabel>Task</FormLabel>
                <Input value={editing.entry} onChange={change('entry')} focusBorderColor="berry.500" />
              </FormControl>
              <FormControl mb={4}>
                <FormLabel>Tag</FormLabel>
                <Input placeholder="No tag" value={editing.tag} onChange={change('tag')} focusBorderColor="berry.500" />
              </FormControl>
              <FormControl>
                <FormLabel>Notes</FormLabel>
                <Textarea placeholder="Add a note" value={editing.description} onChange={change('description')} focusBorderColor="berry.500" />
              </FormControl>
              {error && <Text mt={3} color="berry.700">{error}</Text>}
            </ModalBody>
            <ModalFooter justifyContent="space-between">
              <Button variant={confirming ? 'solid' : 'ghost'} colorScheme="red" onClick={remove}>
                {confirming ? 'Delete for good?' : 'Delete'}
              </Button>
              <Button type="submit" bg="berry.500" color="white" _hover={{ bg: 'berry.600' }}>Save changes</Button>
            </ModalFooter>
          </ModalContent>
        )}
      </Modal>
    </Box>
  );
};

export default CompletedEntries;
