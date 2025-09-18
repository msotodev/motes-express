import express from 'express';
import { add, getAll, getAllNonSensitive, findById } from '../services/notesService.js';
import { toNewNote } from '../utils.js';

const router = express.Router();

router.get('/all', (_, res) => {
  const notes = getAll();

  res.json(notes);
});

router.get('/:id', (req, res) => {
  const id = +req.params.id;
  const note = findById(id);

  if (note === undefined) {
    res.status(404).send(`Note with id "${id}" not founded`);
  }

  res.json(note);
});

router.get('/nonsensitive', (_, res) => {
  const notes = getAllNonSensitive();

  res.json(notes);
});

router.post('/', (req, res) => {
  try {
    const newNote = toNewNote(req.body);
    const added = add(newNote);

    res.json(added);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';

    res.status(400).send(message);
  }
});

export default router;