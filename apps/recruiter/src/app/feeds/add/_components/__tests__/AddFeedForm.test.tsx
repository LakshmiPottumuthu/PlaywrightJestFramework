import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';

import AddFeedForm from '../AddFeedForm';

jest.mock('next/navigation');

function setup(jsx: React.ReactElement) {
    return {
        user: userEvent.setup(),
        ...render(jsx),
    };
}

describe('AddFeedForm', () => {
    it('renders the form', () => {
        render(<AddFeedForm />);

        expect(screen.getByLabelText(/feed url/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/job element/i)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /check my feed/i })).toBeInTheDocument();
    });

    it('shows validation errors for required and invalid fields', async () => {
        const { user } = setup(<AddFeedForm />);
        const submitButton = screen.getByRole('button', { name: /check my feed/i });

        await user.click(submitButton);

        expect(await screen.findByText(/Feed URL is required/i)).toBeInTheDocument();
        expect(await screen.findByText(/Job element name is required/i)).toBeInTheDocument();

        await user.type(screen.getByRole('textbox', { name: /feed/i }), 'invalid-url');
        await user.click(submitButton);

        expect(await screen.findByText(/Please enter a valid feed url/i)).toBeInTheDocument();
    });

    it('submits the form with valid values', async () => {
        const { user } = setup(<AddFeedForm />);
        const feedUrlInput = screen.getByRole('textbox', { name: /feed/i });
        const jobElementInput = screen.getByRole('textbox', { name: /job element/i });

        await user.type(feedUrlInput, 'https://example.com/feed.xml');
        await user.type(jobElementInput, 'job');
        await user.click(screen.getByRole('button', { name: /check my feed/i }));

        // FIXME: Since the form submission logic is a placeholder, we can't assert on side effects here.
        // In a real test, you would mock the submission handler and verify it was called with correct values.
        await waitFor(() => expect(feedUrlInput).toHaveAttribute('aria-invalid', 'false'));

        expect(jobElementInput).toHaveAttribute('aria-invalid', 'false');
    });

    it('disables the submit button while submitting', async () => {
        const { user } = setup(<AddFeedForm />);
        const feedUrlInput = screen.getByRole('textbox', { name: /feed/i });
        const jobElementInput = screen.getByRole('textbox', { name: /job element/i });
        const submitButton = screen.getByRole('button', { name: /check my feed/i });

        await user.type(feedUrlInput, 'https://example.com/feed.xml');
        await user.type(jobElementInput, 'job');
        await user.click(submitButton);

        expect(submitButton).toBeDisabled();
    });

    // FIXME: Needs updating when form submission logic is implemented
    // as using fakeTimers causes issues with async waits and the setTimeouts
    // are just for demonstration purposes anyway

    // eslint-disable-next-line jest/no-commented-out-tests
    // it('shows the default error notification after submit', async () => {
    //     const { user } = setup(<AddFeedForm />);
    //     const feedUrlInput = screen.getByRole('textbox', { name: /feed/i });
    //     const jobElementInput = screen.getByRole('textbox', { name: /job element/i });
    //     const submitButton = screen.getByRole('button', { name: /check my feed/i });

    //     await user.type(feedUrlInput, 'https://example.com/feed.xml');
    //     await user.type(jobElementInput, 'job');

    //     await userEvent.click(submitButton);

    //     const errorNotification = await screen.findByText(/We couldn't read the XML feed/i, {}, { timeout: 2000 });

    //     expect(errorNotification).toBeInTheDocument();
    // });

    // TODO: Add test for successful submission once form submission logic is implemented

    it('renders the FindYourFeedModal', async () => {
        const { user } = setup(<AddFeedForm />);
        const modalTrigger = screen.getByRole('button', { name: /guidance on how to find yours/i });

        expect(modalTrigger).toBeInTheDocument();

        await user.click(screen.getByRole('button', { name: /guidance on how to find yours/i }));

        const modal = await screen.findByRole('dialog');

        expect(modal).toBeInTheDocument();
    });

    it('should have no accessibility violations', async () => {
        const { container } = render(<AddFeedForm />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });
});
