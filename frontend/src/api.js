import axios from 'axios';

// The hosted demo (GitHub Pages) has no server, so entries stay in the visitor's browser.
export const LOCAL = process.env.REACT_APP_STORAGE === 'local';
const KEY = 'focushacker-entries';

const readLocal = () => {
  try {
    return JSON.parse(window.localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};
const writeLocal = (entries) => window.localStorage.setItem(KEY, JSON.stringify(entries));

const BASE_URL = 'http://127.0.0.1:8000'; // Replace with your Django backend URL

// Function to make a GET request to retrieve the work diary entries
export const getWorkDiary = async () => {
  if (LOCAL) return readLocal().map((entry) => ({ ...entry, time: entry.time_taken }));
  try {
    const response = await axios.get(`${BASE_URL}/api/save-entry/`);
    const entries = response.data.map((entry) => ({
      ...entry,
      time: entry.time_taken, // Map the "time_taken" field to "time" field
    }));
    return entries; // Return the modified entries data
  } catch (error) {
    console.error('Error retrieving work diary entries:', error);
    throw error;
  }
};

// Function to make a POST request to save the completed entry
export const saveEntry = async (entry) => {
  if (LOCAL) {
    const entries = readLocal();
    const id = entries.reduce((max, e) => Math.max(max, e.id), 0) + 1;
    writeLocal([...entries, { tag: '', ...entry, id, created_at: new Date().toISOString() }]);
    return;
  }
  try {
    const response = await axios.post(`${BASE_URL}/api/save-entry/`, entry);
    return response.data; // Return the response data if needed
  } catch (error) {
    console.error('Error saving completed entry:', error);
    throw error; // Throw the error for error handling in the component
  }
};

// Function to make a PUT request to edit a existing entry
export const updateEntry = async (entryId, updatedEntry) => {
  if (LOCAL) {
    writeLocal(readLocal().map((e) => (e.id === entryId ? { ...e, ...updatedEntry, id: entryId } : e)));
    return;
  }
  try {
    const response = await axios.put(`${BASE_URL}/api/save-entry/${entryId}/`, updatedEntry);
    return response.data; // Return the response data if needed
  } catch (error) {
    console.error('Error updating entry:', error);
    throw error; // Throw the error for error handling in the component
  }
};

export const deleteEntry = async (entryId) => {
  if (LOCAL) {
    writeLocal(readLocal().filter((e) => e.id !== entryId));
    return;
  }
  await axios.delete(`${BASE_URL}/api/save-entry/${entryId}/`);
};

// Function to make a POST request to sign in with the provided email
export const signIn = async (email) => {
  try {
    const response = await axios.post(`${BASE_URL}/api/sign-in/`, { email });
    return response.data; // Return the response data if needed
  } catch (error) {
    console.error('Error signing in:', error);
    throw error; // Throw the error for error handling in the component
  }
};