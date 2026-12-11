import { cookies } from 'next/headers';
import { api } from './api';

import type { Note, NoteTag } from '../../types/note';
import type { User } from '@/types/user';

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
    const cookieStore = await cookies();
  const response = await api.get<NoteResponse>(
    `/notes`,
    {
      params: {
        search: request,
        page,
        perPage: 12,
        ...(tag && { tag })
        },
      headers: {
        Cookie: cookieStore.toString(),
        },
      }
  );

  return response.data;
};

export const fetchNoteById = async (id: string) => {
    const cookieStore = await cookies();

  const response = await api.get<Note>(`/notes/${id}`,
    {
      headers: {
        Cookie: cookieStore.toString(),
      },
    }
  );
    
  return response.data;
};

// checkSession

type CheckSessionResponse = {
  message: string;
};

export const checkSession = async () => {
  const cookieStore = await cookies();

  const res = await api.get<CheckSessionResponse>('/auth/session',
    {
      headers: {
        Cookie: cookieStore.toString()
      }
    }
  );

  return res.data;
};

// getMe

export const getMe = async () => {
  const cookieStore = await cookies();

  const { data } = await api.get<User>('/users/me',
    {
        headers: {
          Cookie: cookieStore.toString()
      }
    });

  return data;
};