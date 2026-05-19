import { screen } from '@testing-library/react';
import { renderInTestApp } from '@backstage/frontend-test-utils';
import { NotepadPopup } from './NotepadPopup';

describe('NotepadPopup', () => {
  it('renders the textarea with the provided content', async () => {
    await renderInTestApp(
      <NotepadPopup content="My notes" onChange={() => {}} />,
    );

    const textarea = await screen.findByLabelText('Notepad content');
    expect(textarea).toBeInTheDocument();
    expect(textarea).toHaveValue('My notes');
  });

  it('shows the auto-save notice', async () => {
    await renderInTestApp(
      <NotepadPopup content="" onChange={() => {}} />,
    );

    expect(
      await screen.findByText('Saved automatically in your browser'),
    ).toBeInTheDocument();
  });
});
