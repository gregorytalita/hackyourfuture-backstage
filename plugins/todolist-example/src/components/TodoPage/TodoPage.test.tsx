import { screen } from '@testing-library/react';
import { renderInTestApp } from '@backstage/frontend-test-utils';
import { TodoPage } from './TodoPage';

describe('TodoPage', () => {
  it('renders the page with initial todos', async () => {
    await renderInTestApp(<TodoPage />);

    expect(await screen.findByText('Install the backend plugin')).toBeInTheDocument();
    expect(await screen.findByText('Connect the frontend to real data')).toBeInTheDocument();
  });

  it('renders the add task input', async () => {
    await renderInTestApp(<TodoPage />);

    expect(await screen.findByPlaceholderText('What needs to be done?')).toBeInTheDocument();
  });
});
