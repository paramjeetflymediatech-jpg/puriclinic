const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

/**
 * Verifies a Cloudflare Turnstile token against Cloudflare's siteverify API.
 * Skips verification with a warning if TURNSTILE_SECRET_KEY is not configured.
 */
export async function verifyTurnstileToken(token, request) {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  if (!secretKey) {
    console.warn('[Turnstile] TURNSTILE_SECRET_KEY is not configured; skipping verification.');
    return { success: true, skipped: true };
  }

  if (!token || typeof token !== 'string') {
    return { success: false, error: 'Please complete the security verification.' };
  }

  const forwardedFor = request?.headers?.get('x-forwarded-for');
  const remoteip = forwardedFor
    ? forwardedFor.split(',')[0].trim()
    : request?.headers?.get('x-real-ip') || undefined;

  const formData = new URLSearchParams();
  formData.append('secret', secretKey);
  formData.append('response', token);
  if (remoteip) {
    formData.append('remoteip', remoteip);
  }

  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
    });

    const data = await res.json();
    if (!data.success) {
      console.warn('[Turnstile] Verification failed:', data['error-codes']);
      return { success: false, error: 'Security verification failed. Please try again.' };
    }

    return { success: true };
  } catch (err) {
    console.error('[Turnstile] Verification request error:', err);
    return { success: false, error: 'Unable to verify security check. Please try again.' };
  }
}
