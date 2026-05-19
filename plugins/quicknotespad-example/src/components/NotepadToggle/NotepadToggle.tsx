import { Button } from '@backstage/ui';

const toggleStyle: React.CSSProperties = {
  position: 'fixed',
  bottom: 24,
  right: 24,
  zIndex: 1100,
  borderRadius: '50%',
  width: 56,
  height: 56,
  fontSize: '1.5rem',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
};

export function NotepadToggle({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div style={toggleStyle}>
      <Button
        variant="primary"
        onPress={onToggle}
        aria-label={isOpen ? 'Close notepad' : 'Open notepad'}
      >
        {isOpen ? '✕' : '📝'}
      </Button>
    </div>
  );
}
