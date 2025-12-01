import { render, screen } from '@testing-library/react';

// Simple test to verify testing setup works
describe('Testing Setup', () => {
  it('should run a basic test', () => {
    expect(true).toBe(true);
  });

  it('should render a simple component', () => {
    render(<div data-testid="test-div">Test Content</div>);
    expect(screen.getByTestId('test-div')).toHaveTextContent('Test Content');
  });
});
