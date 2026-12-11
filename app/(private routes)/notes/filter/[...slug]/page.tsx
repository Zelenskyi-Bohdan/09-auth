import { Metadata } from "next"
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api/serverApi';
import Notes from './Notes.client';
import { NoteTag } from '@/types/note';

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const rawCategory = slug?.[0];

  const categoryTag: NoteTag | undefined =
    !rawCategory || rawCategory === 'all' ? undefined : (rawCategory as NoteTag);
  
  const category = categoryTag ? categoryTag : 'All';
  
  return {
    title: `Notes category: ${category}`,
    description: `Notes category: ${category}`,
    openGraph: {
      title: `Notes category: ${category}`,
      description: `Notes category: ${category}`,
      url: `https://notehub.com/notes/filter/${category.toLowerCase()}`,
      siteName: 'NoteHub',
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          width: 1200,
          height: 630,
          alt: "The app provides a clean interface for writing, editing, and browsing notes.",
        },
      ],
    },
  };
}

export default async function NotesPage({ params }: Props) {
  const { slug } = await params;
  const rawCategory = slug?.[0];

  const category: NoteTag | undefined =
    !rawCategory || rawCategory === 'all' ? undefined : (rawCategory as NoteTag);

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['notes', '', 1, category],
    queryFn: () => fetchNotes('', 1, category),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Notes tag={category} />
    </HydrationBoundary>
  );
}