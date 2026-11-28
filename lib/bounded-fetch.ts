export async function deadlineFetch(
  input: Parameters<typeof fetch>[0],
  init: RequestInit = {},
  timeoutMs = 15000,
) {
  const deadline = AbortSignal.timeout(timeoutMs);
  const signal = init.signal
    ? AbortSignal.any([init.signal, deadline])
    : deadline;
  return fetch(input, { ...init, signal });
}
export const boundedFetch: typeof fetch = (input, init) =>
  deadlineFetch(input, init);
