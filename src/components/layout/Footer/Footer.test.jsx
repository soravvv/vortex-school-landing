import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FOOTER } from '../../../content/siteContent';
import Footer from './Footer';

describe('Footer', () => {
  it('toggles the approved privacy notice', async () => {
    const user = userEvent.setup();
    render(<Footer />);
    const privacy = screen.getByRole('button', { name: 'Privacy' });

    expect(screen.queryByText(FOOTER.privacyText)).not.toBeVisible();
    await user.click(privacy);
    expect(privacy).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText(FOOTER.privacyText)).toBeVisible();
  });

  it('links Programs and Contact to real in-page targets', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Programs' })).toHaveAttribute('href', '#programs');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '#register');
  });
});
