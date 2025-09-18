import type { NewNote, NonSensitiveNote, Note } from "../types.js";
import notesData from "./notes.json" with { type: "json" };

const notes: Array<Note> = notesData as Array<Note>;

export const getAll = (): Array<Note> => notes;

export const getAllNonSensitive = (): Array<NonSensitiveNote> => notes.map(({ id, date, weather, visibility }) => {
  return {
    id,
    date,
    weather,
    visibility
  };
});

export const findById = (id: number): NonSensitiveNote | undefined => {
  const entry = notes.find(d => d.id === id);
  
  if (entry != null) {
    const { comment, ...restOfNote } = entry;

    return restOfNote;
  }

  return undefined;
}

export const add = (note: NewNote) => {
  const newNote = {
    id: Math.max(...notes.map((d) => d.id), 0) + 1,
    ...note,
  };

  notes.push(newNote);
  
  return newNote;
};