import { useState } from 'react';
import { NotepadToggle } from '../NotepadToggle';
import { NotepadPopup } from '../NotepadPopup';
import { useLocalStorage } from '../../useLocalStorage';

export function NotepadRoot() {
  const [isOpen, setIsOpen] = useState(false);
  const [content, setContent] = useLocalStorage();

  return (
    <>
      {isOpen && <NotepadPopup content={content} onChange={setContent} />}
      <NotepadToggle isOpen={isOpen} onToggle={() => setIsOpen(prev => !prev)} />
    </>
  );
}
