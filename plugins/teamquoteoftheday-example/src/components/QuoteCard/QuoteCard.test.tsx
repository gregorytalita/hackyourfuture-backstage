import { screen } from '@testing-library/react';
import { renderInTestApp } from '@backstage/frontend-test-utils';
import { QuoteCard } from './QuoteCard';

describe('QuoteCard', () => {
  it('renders the quote text and author', async () => {
    const quote = { text: 'Talk is cheap.', author: 'Linus Torvalds' };

    await renderInTestApp(<QuoteCard quote={quote} />);

    expect(await screen.findByText(/Talk is cheap\./)).toBeInTheDocument();
    expect(await screen.findByText(/Linus Torvalds/)).toBeInTheDocument();
  });
});
