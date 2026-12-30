import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, Container } from '@chakra-ui/react';
import NavBar from './Navbar';
import Timer from './Timer';
import CompletedEntries from './CompletedEntries';
import Analysis from './Analysis';
import { saveEntry, getWorkDiary } from './api';

const App = () => {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');

  const loadEntries = async () => {
    try {
      setEntries(await getWorkDiary());
      setError('');
    } catch {
      setError('Could not reach the diary. Start the Django server, then reload.');
    }
  };

  useEffect(() => {
    loadEntries();
  }, []);

  const handleFinish = async (entry) => {
    try {
      await saveEntry({ description: 'No Description', ...entry });
      // Reload so the new row has its id (needed to edit it) and its timestamp.
      await loadEntries();
    } catch {
      setError(`"${entry.entry}" was not saved. Check that the Django server is running.`);
    }
  };

  return (
    <Router>
      <Container maxW="760px" px={5} pb={16}>
        <NavBar />
        <Timer onFinish={handleFinish} />
        {error && <Box role="alert" mt={4} color="berry.700">{error}</Box>}
        <Routes>
          <Route path="/" element={<CompletedEntries entries={entries} onSaved={loadEntries} />} />
          <Route path="/analysis" element={<Analysis entries={entries} />} />
        </Routes>
      </Container>
    </Router>
  );
};

export default App;
