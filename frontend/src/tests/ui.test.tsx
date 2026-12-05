import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  AlertBanner,
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Input,
  LoadingSkeleton,
} from '../components/ui';

describe('UI Primitives', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders Card with tone and children', () => {
    render(
      <Card tone="pink" data-testid="metro-card">
        <p>District Court Interchange</p>
      </Card>,
    );
    const card = screen.getByTestId('metro-card');
    expect(card).toHaveTextContent('District Court Interchange');
    expect(card.className).toContain('border-l-metro-pink');
  });

  it('renders Badge variants with accessible text', () => {
    render(
      <div>
        <Badge variant="operational">Operational</Badge>
        <Badge variant="skipped">Skipped</Badge>
        <Badge variant="verified">Verified</Badge>
        <Badge variant="estimate">Estimate</Badge>
      </div>,
    );
    expect(screen.getByText('Operational')).toBeInTheDocument();
    expect(screen.getByText('Skipped')).toBeInTheDocument();
    expect(screen.getByText('Verified')).toBeInTheDocument();
    expect(screen.getByText('Estimate')).toBeInTheDocument();
  });

  it('renders AlertBanner with appropriate ARIA role', () => {
    const { rerender } = render(
      <AlertBanner tone="warning" title="Station Advisory">
        Balewadi Phata is currently skipped.
      </AlertBanner>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Station Advisory');
    expect(screen.getByRole('alert')).toHaveTextContent('Balewadi Phata is currently skipped.');

    rerender(
      <AlertBanner tone="info" title="Live Info">
        Shuttle frequency is 10 mins.
      </AlertBanner>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Live Info');
  });

  it('renders Button with accessible touch target classes and handles clicks', () => {
    const onClick = vi.fn();
    render(
      <Button variant="primary" onClick={onClick}>
        Calculate Fare
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Calculate Fare' });
    expect(btn.className).toContain('min-h-[44px]');
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('disables Button when loading', () => {
    render(<Button loading>Submitting</Button>);
    const btn = screen.getByRole('button', { name: 'Submitting' });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
  });

  it('renders Input with explicit label and error message', () => {
    render(
      <Input
        label="Distance (km)"
        error="Enter a valid distance"
        helperText="Minimum 0.1 km"
      />,
    );
    const input = screen.getByLabelText('Distance (km)');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid distance');
    expect(screen.getByText('Minimum 0.1 km')).toBeInTheDocument();
  });

  it('renders EmptyState and ErrorState with retry action', () => {
    const onRetry = vi.fn();
    render(
      <div>
        <EmptyState title="No shuttles found" description="Try another station." />
        <ErrorState message="Network unavailable" onRetry={onRetry} />
      </div>,
    );
    expect(screen.getByText('No shuttles found')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveTextContent('Network unavailable');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('renders LoadingSkeleton with status role and busy state', () => {
    render(<LoadingSkeleton lines={2} label="Loading stations" />);
    const status = screen.getByRole('status', { name: 'Loading stations' });
    expect(status).toHaveAttribute('aria-busy', 'true');
  });
});
