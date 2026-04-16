import { Note, NoteStatusCode } from '../types/Note';

//const API_URL = process.env.NODE_ENV === 'development' ? 'http://localhost:8080/api/notes' : '/api/notes';
const API_URL = '/api/notes';
console.log('API_URL:', API_URL);  // Log the API URL

export const getAllNotes = async (): Promise<Note[]> => {
  console.log('Fetching all notes from:', `/api/notes/all`);  // Log the full endpoint
  try {
    const response = await fetch(`${API_URL}/all`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log('API response:', data); // Log the response data
    return data;
  } catch (error) {
    console.error('Error fetching notes:', error);
    return [];
  }
};

export const getNote = async (id: number): Promise<Note> => {
  console.log(`Fetching note with id ${id} from:`, `${API_URL}/get/${id}`);  // Log the full endpoint
  try {
    const response = await fetch(`${API_URL}/get/${id}`);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching note:', error);
    throw error;
  }
};

export const addNote = async (note: Omit<Note, 'id'>): Promise<Note> => {
  console.log('Adding note to:', `${API_URL}/add`, note);  // Log the full endpoint and note data
  try {
    const response = await fetch(`${API_URL}/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(note),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error adding note:', error);
    throw error;
  }
};

export const updateNote = async (note: Note): Promise<Note> => {
  console.log('Updating note at:', `${API_URL}/update`, note);  // Log the full endpoint and note data
  try {
    const response = await fetch(`${API_URL}/update`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(note),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error updating note:', error);
    throw error;
  }
};

export const getNotesByStatus = async (
  status: NoteStatusCode
): Promise<Note[]> => {
  const response = await fetch(`/api/notes/status/${status}`);

  if (!response.ok) {
    throw new Error("Failed to fetch notes by status");
  }

  return response.json();
};

export const getNotesByDateAsc = async (): Promise<Note[]> => {
  const response = await fetch(`/api/notes/date/asc`);
  if (!response.ok) {throw new Error("Failed to fetch notes by due date asc")};
  return response.json();
};

export const getNotesByDateDesc = async (): Promise<Note[]> => {
  const response = await fetch(`/api/notes/date/desc`);
  if (!response.ok) {throw new Error("Failed to fetch notes by due date desc")};
  return response.json();
};