'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { CreateNoteData } from '@/lib/api/clientApi';
import { createNote } from '@/lib/api/clientApi';
import { useNoteStore } from '@/lib/store/noteStore'; 
import type { NoteTag } from '@/types/note';
import css from './NoteForm.module.css';

export default function NoteForm() {
    const queryClient = useQueryClient();
    const router = useRouter();
    const { draft, setDraft, clearDraft } = useNoteStore();

    const handleSubmit = async (formData: FormData) => {
        const title: string = formData.get('title') as string;
        const content: string = formData.get('content') as string;
        const tag: NoteTag = formData.get('tag') as NoteTag;

        const draft: CreateNoteData = {
            title,
            content,
            tag,
        };

        try {
            await createMutation.mutateAsync(draft);
        } catch (error) {
            console.error('Failed to create note:', error);
        }
  };

    const createMutation = useMutation({
        mutationFn: createNote,

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['notes'],
            });

            clearDraft();

            router.push('/notes/filter/all');
        },
    });

    return (
            <form>
                <div className={css.formGroup}>
                    <label htmlFor="title">Title</label>
                <input
                    id="title"
                    type="text"
                    name="title"
                    onChange={(evt: React.ChangeEvent<HTMLInputElement>) => setDraft({title: evt.target.value})}
                    className={css.input}
                    defaultValue={draft.title}
                    minLength={3}
                    maxLength={50}
                    required />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor="content">Content</label>
                    <textarea
                        id="content"
                        name="content"
                        rows={8}
                        onChange={(evt: React.ChangeEvent<HTMLTextAreaElement>) => setDraft({content: evt.target.value})}
                        className={css.textarea}
                        defaultValue={draft.content}
                        maxLength={500}
                    />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor="tag">Tag</label>
                    <select id="tag" name="tag" onChange={(evt: React.ChangeEvent<HTMLSelectElement>) => setDraft({tag: evt.target.value as NoteTag})} className={css.select} defaultValue={draft.tag} required>
                    <option value="Todo">Todo</option>
                    <option value="Work">Work</option>
                    <option value="Personal">Personal</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Shopping">Shopping</option>
                    </select>
                </div>

                {createMutation.isError && (
                    <p className={css.error}>
                        Failed to create note. Please try again.
                    </p>
                )}

                <div className={css.actions}>
                    <button type="button" className={css.cancelButton} onClick={() => router.back()}>
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className={css.submitButton}
                        disabled={createMutation.isPending}
                        formAction={handleSubmit}
                    >
                        {createMutation.isPending ? 'Creating...' : 'Create note'}
                    </button>
                </div>
            </form>
          )}