import { screen } from '@testing-library/react';
import { renderInTestApp } from '@backstage/frontend-test-utils';
import { NotepadToggle } from './NotepadToggle';

describe('NotepadToggle', () => {
  it('shows the notepad emoji when closed', async () => {
    await renderInTestApp(
      <NotepadToggle isOpen={false} onToggle={() => {}} />,
    );

    expect(await screen.findByLabelText('Open notepad')).toBeInTheDocument();
  });

  it('shows the close icon when open', async () => {
    await renderInTestApp(
      <NotepadToggle isOpen={true} onToggle={() => {}} />,
    );

    expect(await screen.findByLabelText('Close notepad')).toBeInTheDocument();
  });
});
