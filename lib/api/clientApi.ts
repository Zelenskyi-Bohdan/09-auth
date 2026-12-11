import type { Note, NoteTag } from '../../types/note.js';
import type { User } from '@/types/user';
import { api } from './api';

interface NoteResponse {
    page: number;
    notes: Note[];
    totalPages: number;
}

export interface CreateNoteData {
    title: string;
    content: string;
    tag: NoteTag;
}

export const fetchNotes = async (
  request: string,
  page: number,
  tag?: NoteTag
): Promise<NoteResponse> => {
  const response = await api.get<NoteResponse>(
    `/notes`,
    {
      params: {
        search: request,
        page,
        perPage: 12,
        ...(tag && { tag })
        }
    }
  );

  return response.data;
};

export const createNote = async (
    note: CreateNoteData
): Promise<Note> => {
    const response = await api.post<Note>('/notes', note);

    return response.data;
};

export const deleteNote = async (
    id: string
): Promise<Note> => {
    const response = await api.delete<Note>(`/notes/${id}`);

    return response.data;
};

export const fetchNoteById = async (id: string) => {
  const response = await api.get<Note>(`/notes/${id}`);
    
  return response.data;
};

// Register

type AutorizationRequest = {
  email: string;
  password: string;
};

export const register = async (data: AutorizationRequest): Promise<User> => {
  const res = await api.post<User>('/auth/register', data);

  return res.data;
};

// Login

export const login = async (data: AutorizationRequest): Promise<User> => {
  const res = await api.post<User>('/auth/login', data);

  return res.data;
};

// LogOut

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout')
};

// checkSession

type CheckSessionResponse = {
  message: string;
};

export const checkSession = async () => {
  const res = await api.get<CheckSessionResponse>('/auth/session');

  return res.data;
};

// getMe

export const getMe = async () => {
  const { data } = await api.get<User>('/users/me');

  return data;
};

// updateMe

type UpdateUser = {
  email: string;
  username: string;
};

export const updateMe = async ({ email, username }: UpdateUser): Promise<User> => {
  const { data } = await api.patch<User>('/users/me', {
    email,
    username
   });

  return data;
};