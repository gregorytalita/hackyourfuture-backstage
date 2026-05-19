import { screen } from '@testing-library/react';
import { renderInTestApp } from '@backstage/frontend-test-utils';
import { CounterPage } from './CounterPage';

describe('CounterPage', () => {
  it('renders the counter and the report button', async () => {
    await renderInTestApp(<CounterPage />);

    expect(await screen.findByText('days without incidents')).toBeInTheDocument();
    expect(await screen.findByText(/Report Incident/)).toBeInTheDocument();
  });
});
