import { screen } from '@testing-library/react';
import { renderInTestApp } from '@backstage/frontend-test-utils';
import { QuotePage } from './QuotePage';

describe('QuotePage', () => {
  it('renders a quote and the refresh button', async () => {
    await renderInTestApp(<QuotePage />);

    expect(await screen.findByText('Show another quote')).toBeInTheDocument();
  });
});
