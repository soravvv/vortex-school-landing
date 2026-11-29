import {
  RegistrationError,
  SUBMISSION_ERROR_MESSAGES,
  SUBMISSION_MODE,
  sendRegistration,
  toRequestBody,
} from './registrationApi';

const URL = 'http://127.0.0.1:8765/api/register';
const BODY = Object.freeze({
  full_name: 'Sample Learner',
  email: 'learner@example.com',
  program: 'Digital Foundations',
  consent: true,
});

/** A fake `fetch` resolving with the given HTTP status. */
const fakeFetch = (status) => vi.fn().mockResolvedValue({
  ok: status >= 200 && status < 300,
  status,
});

describe('toRequestBody', () => {
  it('maps form state to the API field names and trims text', () => {
    expect(toRequestBody({
      fullName: '  Sample Learner ', email: ' learner@example.com ', program: 'Digital Foundations', consent: true,
    })).toEqual(BODY);
  });
});

describe('sendRegistration', () => {
  it('sends nothing in local-only mode', async () => {
    const fetchImpl = vi.fn();
    await expect(sendRegistration(BODY, { url: null, fetchImpl }))
      .resolves.toEqual({ mode: SUBMISSION_MODE.LOCAL });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it('POSTs JSON and resolves on 201', async () => {
    const fetchImpl = fakeFetch(201);
    await expect(sendRegistration(BODY, { url: URL, fetchImpl }))
      .resolves.toEqual({ mode: SUBMISSION_MODE.API });
    expect(fetchImpl).toHaveBeenCalledWith(URL, expect.objectContaining({
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(BODY),
    }));
  });

  it.each([400, 422])('maps HTTP %i to the approved invalid message', async (status) => {
    await expect(sendRegistration(BODY, { url: URL, fetchImpl: fakeFetch(status) }))
      .rejects.toMatchObject({ code: 'rejected', message: SUBMISSION_ERROR_MESSAGES.rejected });
  });

  it('maps other statuses to a server error', async () => {
    await expect(sendRegistration(BODY, { url: URL, fetchImpl: fakeFetch(500) }))
      .rejects.toMatchObject({ code: 'server' });
  });

  it('maps a network failure to "unavailable"', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    const promise = sendRegistration(BODY, { url: URL, fetchImpl });
    await expect(promise).rejects.toBeInstanceOf(RegistrationError);
    await expect(promise).rejects.toMatchObject({ code: 'unavailable' });
  });

  it('aborts after the timeout and reports "unavailable"', async () => {
    const fetchImpl = vi.fn((_url, { signal }) => new Promise((_resolve, reject) => {
      signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')));
    }));
    await expect(sendRegistration(BODY, { url: URL, fetchImpl, timeoutMs: 10 }))
      .rejects.toMatchObject({ code: 'unavailable' });
  });
});
