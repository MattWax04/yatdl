import { Note } from '../types/Note';
import { getAllNotes, getNote, addNote, updateNote, getNotesByDateAsc, getNotesByDateDesc } from '../services/noteService';

/* Test Data */
const testNote = {text: 'Test Note'} as Omit<Note, 'id'>;
const testNotes: Note[] = [
  { id: 1, text: 'Test Note 1', status: 0, dueDate: "2026-02-09"},
  { id: 2, text: 'Test Note 2', status: 0, dueDate: "2026-02-09" },
  { id: 3, text: 'Test Note 3', status: 0, dueDate: "2026-02-09"},
];
const testId = 2

//Note: Ignore status and dueDate in these tests, as they were made before these fields were added to Note type and thus these fields should not affect the tests

/* Test 1 */
test('getAllNotes returns all notes if HTTP response is okay', async () => {
  /* Creating a mock function with a fake response, and assigning it to 'fetch'. */
  /* This way, when 'fetch' is called inside 'getAllNotes', it uses this mock instead of a real HTTP request. */
  global.fetch = jest.fn().mockResolvedValue({
    ok: true, // Simulating a successful HTTP response
    json: async() => testNotes // Simulating the JSON body of the response with our test notes
  })

  const returnedNotes = await getAllNotes(); // Calling the function and awaiting its result to be fetched
  expect(returnedNotes).toEqual(testNotes); // We expect the returned notes to match our test notes
});

/* Test 2 */
test('getAllNotes returns an empty array if HTTP response is not ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: false, // Simulating a failed HTTP response, which causes 'getAllNotes' to throw an error
    json: async() => testNotes
  })

  const returnedNotes = await getAllNotes();
  expect(returnedNotes).toEqual([]); // We expect an empty array when the response is not ok
});

/* Test 3 */
test('getNote returns a note using its id if HTTP response is ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async() => testNotes[testId - 1]
  })

  const returnedNote = await getNote(testId); // We call 'getNote' with 'testId' but it does not matter as we already passed its value in the mock fetch response
  expect(returnedNote).toEqual(testNotes[testId - 1]);
});

/* Test 4 */
test('getNote throws an error if HTTP response is not ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    json: async() => testNotes[testId - 1]
  })

  /* We try to catch the error in a try-catch block */
  let errorCaught = false // A flag to indicate if an error was caught
  try {
    await getNote(testId);
  } catch (error) {
    errorCaught = true
  }
  expect(errorCaught).toBeTruthy() // We expect that an error was caught
});

/* Test 5 */
test('addNote adds a new note using a text body and returns it if HTTP response is ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async() => testNote
  })
  const returnedNote = await addNote(testNote);
  expect(returnedNote).toEqual(testNote);
});

/* Test 6 */
test('addNote throws an error if HTTP response is not ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    json: async() => testNote
  })

  let errorCaught = false
  try {
    await addNote(testNote);
  } catch (error) {
    errorCaught = true
  }
  expect(errorCaught).toBeTruthy()
});

/* Test 7 */
test('updateNote updates a note and returns it if HTTP response is ok', async () => {
  const updatedNote = {id: 1, text: 'Updated Note'}
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async() => updatedNote
  })
  const returnedNote = await updateNote(testNotes[0]);
  expect(returnedNote).toEqual(updatedNote);
});

/* Test 8 */
test('updateNote throws an error if HTTP response is not ok', async () => {
  const updatedNote = {id: 1, text: 'Updated Note'}
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    json: async() => updatedNote
  })

  let errorCaught = false
  try {
    await updateNote(testNotes[0]);
  } catch (error) {
    errorCaught = true
  }
  expect(errorCaught).toBeTruthy()
});

// Added for Sprint 3 to test Date filtering

/* Test 9 */
test('getNotesByDateAsc returns notes sorted by due date asc if HTTP response is ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => testNotes
  });

  const returnedNotes = await getNotesByDateAsc();
  expect(returnedNotes).toEqual(testNotes);
});

/* Test 10 */
test('getNotesByDateAsc throws an error if HTTP response is not ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    json: async () => testNotes
  });

  let errorCaught = false;
  try {
    await getNotesByDateAsc();
  } catch (error) {
    errorCaught = true;
  }
  expect(errorCaught).toBeTruthy();
});

/* Test 11 */
test('getNotesByDateDesc returns notes sorted by due date desc if HTTP response is ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => testNotes
  });

  const returnedNotes = await getNotesByDateDesc();
  expect(returnedNotes).toEqual(testNotes);
});

/* Test 12 */
test('getNotesByDateDesc throws an error if HTTP response is not ok', async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: false,
    json: async () => testNotes
  });

  let errorCaught = false;
  try {
    await getNotesByDateDesc();
  } catch (error) {
    errorCaught = true;
  }
  expect(errorCaught).toBeTruthy();
});
