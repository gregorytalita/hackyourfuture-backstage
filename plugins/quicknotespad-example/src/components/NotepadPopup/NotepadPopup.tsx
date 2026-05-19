import { Card, CardHeader, CardBody, CardFooter, Text } from '@backstage/ui';

const popupStyle: React.CSSProperties = {
  position: 'fixed',
  bottom: 92,
  right: 24,
  zIndex: 1100,
  width: 360,
  maxHeight: 480,
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
  borderRadius: 12,
  overflow: 'hidden',
};

const textareaStyle: React.CSSProperties = {
  width: '100%',
  minHeight: 240,
  border: 'none',
  outline: 'none',
  resize: 'vertical',
  fontFamily: 'inherit',
  fontSize: '0.9rem',
  lineHeight: 1.6,
  padding: 0,
  background: 'transparent',
  color: 'inherit',
};

export function NotepadPopup({
  content,
  onChange,
}: {
  content: string;
  onChange: (value: string) => void;
}) {
  return (
    <div style={popupStyle}>
      <Card>
        <CardHeader>
          <Text variant="title-small">📝 Quick Notes</Text>
        </CardHeader>
        <CardBody>
          <textarea
            style={textareaStyle}
            value={content}
            onChange={e => onChange(e.target.value)}
            placeholder="Type your notes here..."
            aria-label="Notepad content"
          />
        </CardBody>
        <CardFooter>
          <Text variant="body-x-small" color="secondary">
            Saved automatically in your browser
          </Text>
        </CardFooter>
      </Card>
    </div>
  );
}
