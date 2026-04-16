export type NoteStatus = "not started" | "in progress" | "done";

export type NoteStatusCode = 0 | 1 | 2;

export type FilterValue = "all" | NoteStatusCode | "dueAsc" | "dueDesc";

export interface Note {
  id: number;
  text: string;
  status: NoteStatusCode;
  dueDate: string | null;
}

export const statusToCode = (s: NoteStatus): NoteStatusCode =>
  s === "not started" ? 0 : s === "in progress" ? 1 : 2;

export const codeToStatus = (c: NoteStatusCode): NoteStatus =>
  c === 0 ? "not started" : c === 1 ? "in progress" : "done";
