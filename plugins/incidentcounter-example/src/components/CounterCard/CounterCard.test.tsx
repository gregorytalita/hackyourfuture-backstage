import { screen } from '@testing-library/react';
import { renderInTestApp } from '@backstage/frontend-test-utils';
import { CounterCard } from './CounterCard';

describe('CounterCard', () => {
  it('renders the day count', async () => {
    await renderInTestApp(<CounterCard days={5} />);

    expect(await screen.findByText('5')).toBeInTheDocument();
    expect(await screen.findByText('days without incidents')).toBeInTheDocument();
  });

  it('uses singular form for 1 day', async () => {
    await renderInTestApp(<CounterCard days={1} />);

    expect(await screen.findByText('day without incidents')).toBeInTheDocument();
  });

  it('shows the fire emoji at 0 days', async () => {
    await renderInTestApp(<CounterCard days={0} />);

    expect(await screen.findByText('🔥')).toBeInTheDocument();
  });
});
