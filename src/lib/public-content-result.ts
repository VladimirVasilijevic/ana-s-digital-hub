export const CONTENT_UNAVAILABLE =
  "Sadržaj trenutno nije dostupan. Pokušaj ponovo za koji trenutak.";

/** Log database diagnostics on the server; expose only a safe message to visitors. */
export function readPublicResult<T>(
  source: string,
  result: { data: T; error: { code?: string; message: string } | null },
): T {
  if (result.error) {
    console.error(`[public-content:${source}]`, {
      code: result.error.code,
      message: result.error.message,
    });
    throw new Error(CONTENT_UNAVAILABLE);
  }
  return result.data;
}
