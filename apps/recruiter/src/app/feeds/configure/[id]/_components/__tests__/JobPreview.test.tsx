import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { PreviewItem } from '../../_types';
import JobPreview from '../JobPreview';

const mockItems: PreviewItem[] = [
    { label: 'Job Title', value: 'Software Engineer', icon: 'briefcase' },
    { label: 'Location', value: 'London', icon: 'location' },
    { label: 'Salary', value: '', icon: 'money' },
];

function setup(jsx: React.ReactElement) {
    return {
        user: userEvent.setup(),
        ...render(jsx),
    };
}

describe('JobPreview', () => {
    it('renders the preview button', () => {
        render(<JobPreview items={mockItems} />);
        expect(screen.getByRole('button', { name: /Preview Job View/i })).toBeVisible();
    });

    it('opens the dialog when preview button is clicked', async () => {
        const { user } = setup(<JobPreview items={mockItems} />);
        const button = screen.getByRole('button', { name: /Preview Job View/i });

        await user.click(button);

        expect(screen.getByText(/Job Preview/i)).toBeVisible();
        expect(screen.getByText(/Please review the mapping/i)).toBeVisible();
    });

    it('renders all preview items', async () => {
        const { user } = setup(<JobPreview items={mockItems} />);
        const button = screen.getByRole('button', { name: /Preview Job View/i });

        await user.click(button);

        expect(screen.getByText('Job Title')).toBeVisible();
        expect(screen.getByText('Software Engineer')).toBeVisible();
        expect(screen.getByText('Location')).toBeVisible();
        expect(screen.getByText('London')).toBeVisible();
        expect(screen.getByText('Salary')).toBeVisible();
        expect(screen.getByText('Select an XML field to display a preview')).toBeVisible();
    });

    it('closes the dialog when preview button is clicked', async () => {
        const { user } = setup(<JobPreview items={mockItems} />);
        const button = screen.getByRole('button', { name: /Preview Job View/i });

        await user.click(button);

        const dialog = await screen.findByRole('dialog');
        const closeButton = within(dialog).getByRole('button', { name: /close/i });

        await user.click(closeButton);

        expect(screen.queryByText(/Job Preview/i)).not.toBeInTheDocument();
    });
});
