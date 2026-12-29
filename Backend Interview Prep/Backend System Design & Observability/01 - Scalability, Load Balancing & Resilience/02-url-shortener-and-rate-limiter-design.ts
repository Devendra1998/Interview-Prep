/**
 * Topic: Base62 Encoder & URL Shortener In-Memory Service Model
 * Run: node 02-url-shortener-and-rate-limiter-design.ts
 */
const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function encodeBase62(num: number): string {
  if (num === 0) return ALPHABET[0];
  let out = "";
  let n = num;
  while (n > 0) {
    out = ALPHABET[n % 62] + out;
    n = Math.floor(n / 62);
  }
  return out;
}

class UrlShortener {
  private seq = 100000;
  private byCode = new Map<string, string>();

  shorten(longUrl: string): string {
    const code = encodeBase62(++this.seq);
    this.byCode.set(code, longUrl);
    return code;
  }

  resolve(code: string): string | null {
    return this.byCode.get(code) ?? null;
  }
}

const svc = new UrlShortener();
const code = svc.shorten("https://developer.mozilla.org/en-US/docs/Web/JavaScript");
console.log("Short code:", code, "->", svc.resolve(code));
