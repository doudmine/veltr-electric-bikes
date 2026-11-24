export const CART_COOKIE = 'veltr_cart';
const MAX_AGE = 60 * 60 * 24 * 10;

/** Reads the opaque cart identifier from the HttpOnly cookie. The full Storefront
 * cart ID (including its ?key= secret) never leaves the server. */
export function getCartId(request: Request): string | null {
  const cookies = request.headers.get('cookie') ?? '';
  for (const entry of cookies.split(';')) {
    const [name, ...value] = entry.trim().split('=');
    if (name === CART_COOKIE) {
      try {
        return decodeURIComponent(value.join('=')) || null;
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function setCartCookie(headers: Headers, cartId: string): void {
  const secure = import.meta.env.PROD ? '; Secure' : '';
  headers.append(
    'Set-Cookie',
    `${CART_COOKIE}=${encodeURIComponent(cartId)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE}${secure}`,
  );
}

export function clearCartCookie(headers: Headers): void {
  const secure = import.meta.env.PROD ? '; Secure' : '';
  headers.append(
    'Set-Cookie',
    `${CART_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`,
  );
}
