import type { Metadata } from "next"
import css from './CreateNote.module.css';
import NoteForm from '@/components/NoteForm/NoteForm';

export const metadata: Metadata = {
  title: "Create note",
  description: "Create note",
  openGraph: {
      title: `Create note`,
      description: "Create note",
      url: `https://notehub.com/notes/action/create/`,
      siteName: 'NoteHub',
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: "The app provides a clean interface for writing, editing, and browsing notes.",
        },
      ],
      type: 'website',
    },
};

export default function CreateNote() {
    return (
        <div className={css.main}>
            <div className={css.container}>
                <h1 className={css.title}>Create note</h1>
                <NoteForm />
            </div>
        </div>
    );
}