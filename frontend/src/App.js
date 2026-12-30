import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Box, Container } from '@chakra-ui/react';
import NavBar from './Navbar';
import Timer from './Timer';
import CompletedEntries from './CompletedEntries';
import Analysis from './Analysis';
import { saveEntry, getWorkDiary, LOCAL } from './api';

const App = () => {
  const [entries, setEntries] = useState([]);
  const [error, setError] = useState('');

  const loadEntries = async () => {
    try {
      setEntries(await getWorkDiary());
      setError('');
    } catch {
      setError(LOCAL ? 'Could not read your diary from this browser.' : 'Could not reach the diary. Start the Django server, then reload.');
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
      setError(`"${entry.entry}" was not saved. ${LOCAL ? 'This browser is blocking storage.' : 'Check that the Django server is running.'}`);
    }
  };

  return (
    <Router basename={process.env.PUBLIC_URL}>
      <Container maxW="760px" px={5} pb={16}>
        <NavBar />
        <Timer onFinish={handleFinish} />
        {LOCAL && <Box mt={3} fontSize="sm" opacity={0.7}>Your entries stay in this browser only.</Box>}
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
