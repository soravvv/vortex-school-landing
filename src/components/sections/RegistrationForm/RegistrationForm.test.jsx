import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { REGISTRATION } from '../../../content/siteContent';
import { ERROR_MESSAGES } from '../../../features/registration/validation';
import RegistrationForm from './RegistrationForm';

const API_URL = 'http://127.0.0.1:8765/api/register';
const submitButton = () => screen.getByRole('button', { name: /Submit registration|Submitting/ });

const fillValidForm = async (user) => {
  await user.type(screen.getByLabelText(/Full name/), 'Sample Learner');
  await user.type(screen.getByLabelText(/Email address/), 'learner@example.com');
  await user.selectOptions(screen.getByLabelText(/Program of interest/), 'Data & Analytics');
  await user.click(screen.getByLabelText(REGISTRATION.labels.consent));
};

afterEach(() => vi.restoreAllMocks());

describe('RegistrationForm', () => {
  it('blocks an empty submission, shows the review message and focuses the first field', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    render(<RegistrationForm apiUrl={API_URL} />);

    await user.click(submitButton());

    expect(screen.getByRole('alert')).toHaveTextContent(REGISTRATION.invalid);
    const name = screen.getByLabelText(/Full name/);
    expect(name).toHaveFocus();
    expect(name).toHaveAccessibleDescription(ERROR_MESSAGES.fullNameRequired);
    expect(screen.getByLabelText(REGISTRATION.labels.consent)).toHaveAccessibleDescription(
      ERROR_MESSAGES.consentRequired,
    );
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('POSTs the API body once, disables the button while sending, then confirms', async () => {
    let resolveFetch;
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(
      () => new Promise((resolve) => { resolveFetch = resolve; }),
    );
    const user = userEvent.setup();
    render(<RegistrationForm apiUrl={API_URL} />);

    await fillValidForm(user);
    await user.click(submitButton());
    expect(submitButton()).toBeDisabled();
    await user.click(submitButton()); // duplicate attempt is ignored
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(JSON.parse(fetchSpy.mock.calls[0][1].body)).toEqual({
      full_name: 'Sample Learner',
      email: 'learner@example.com',
      program: 'Data & Analytics',
      consent: true,
    });

    resolveFetch({ ok: true, status: 201 });
    const status = await screen.findByRole('status');
    expect(status).toHaveTextContent(REGISTRATION.success);
    expect(status).toHaveFocus();
  });

  it('shows the review message when the server rejects the fields (422)', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 422 });
    const user = userEvent.setup();
    render(<RegistrationForm apiUrl={API_URL} />);

    await fillValidForm(user);
    await user.click(submitButton());

    expect(await screen.findByRole('alert')).toHaveTextContent(REGISTRATION.invalid);
    expect(screen.getByLabelText(/Full name/)).toHaveValue('Sample Learner'); // input kept
  });

  it('sends nothing and says so in local-only mode', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    render(<RegistrationForm apiUrl={null} />);

    expect(screen.getByText(REGISTRATION.localOnlyNotice)).toBeInTheDocument();
    await fillValidForm(user);
    await user.click(submitButton());

    expect(await screen.findByRole('status')).toHaveTextContent(REGISTRATION.localOnlySuccess);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
