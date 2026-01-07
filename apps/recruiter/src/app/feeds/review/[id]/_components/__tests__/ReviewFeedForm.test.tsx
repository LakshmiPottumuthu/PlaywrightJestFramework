import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { FEED_FORMAT } from '@/app/feeds/_constants';

import ReviewFeedForm from '../ReviewFeedForm';

// Mock props
const mockChildren = <div data-testid="child-content">Child Content</div>;
const mockFeedFormat = FEED_FORMAT.STANDARD;

function setup(jsx: React.ReactElement) {
    return {
        user: userEvent.setup(),
        ...render(jsx),
    };
}

describe('ReviewFeedForm', () => {
    it('renders the form', () => {
        render(<ReviewFeedForm feedFormat={mockFeedFormat} />);
        expect(screen.getByLabelText(/Feed Name/i)).toBeVisible();
        expect(screen.getByRole('button', { name: /add this feed/i })).toBeVisible();
    });

    it('renders the correct stepper items for standard feed', () => {
        render(<ReviewFeedForm feedFormat={FEED_FORMAT.STANDARD}>{mockChildren}</ReviewFeedForm>);
        const provideUrlElements = screen.getAllByText(/Provide URL/i);
        const reviewElements = screen.getAllByText(/Review/i);

        expect(provideUrlElements.length).toBeGreaterThan(0);
        expect(reviewElements.length).toBeGreaterThan(0);
    });

    it('disables submit button when submitting', async () => {
        const { user } = setup(<ReviewFeedForm feedFormat={mockFeedFormat} />);
        const feedNameInput = screen.getByRole('textbox', { name: /feed/i });
        const submitButton = screen.getByRole('button', { name: /add this feed/i });

        expect(submitButton).toBeEnabled();

        await user.type(feedNameInput, 'My Feed');
        await user.click(submitButton);

        expect(submitButton).toBeDisabled();
    });

    it('shows validation error when submitting empty form', async () => {
        const { user } = setup(<ReviewFeedForm feedFormat={mockFeedFormat} />);
        const submitButton = screen.getByRole('button', { name: /add this feed/i });

        await user.click(submitButton);

        expect(await screen.findByText(/Provide a display/i)).toBeVisible();
    });

    it('submits the form with valid values', async () => {
        const { user } = setup(<ReviewFeedForm feedFormat={mockFeedFormat} />);
        const feedNameInput = screen.getByRole('textbox', { name: /feed/i });
        const submitButton = screen.getByRole('button', { name: /add this feed/i });

        await user.type(feedNameInput, 'My Feed');
        await user.click(submitButton);

        // FIXME: Since the form submission logic is a placeholder, we can't assert on side effects here.
        // In a real test, you would mock the submission handler and verify it was called with correct values.
        await waitFor(() => expect(feedNameInput).toHaveAttribute('aria-invalid', 'false'));
    });
});
