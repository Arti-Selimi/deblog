const CLIENT_TOKEN_KEY = "deblog_token";

export class GraphqlError extends Error {
  code?: string;
  constructor(message: string, code?: string) {
    super(message);
    this.name = "GraphqlError";
    this.code = code;
  }
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(CLIENT_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (token) {
      window.localStorage.setItem(CLIENT_TOKEN_KEY, token);
    } else {
      window.localStorage.removeItem(CLIENT_TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function getEndpoint(): string {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_GRAPHQL_URL ?? "/api/graphql";
  }
  return (
    process.env.INTERNAL_GRAPHQL_URL ??
    `${process.env.BACKEND_ORIGIN ?? "http://localhost:8000"}/graphql`
  );
}

interface GraphqlResponse<T> {
  data?: T;
  errors?: Array<{ message: string; extensions?: { code?: string } }>;
}

export async function graphqlRequest<T>(
  query: string,
  variables?: Record<string, unknown>,
  options?: { cookieHeader?: string; token?: string | null },
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  const token = options?.token !== undefined ? options.token : getStoredToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  if (options?.cookieHeader) {
    headers.Cookie = options.cookieHeader;
  }

  const response = await fetch(getEndpoint(), {
    method: "POST",
    headers,
    credentials: "include",
    cache: "no-store",
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok && response.headers.get("content-type")?.includes("application/json") !== true) {
    throw new GraphqlError(`Request failed (${response.status}).`);
  }

  const payload = (await response.json()) as GraphqlResponse<T>;

  if (payload.errors && payload.errors.length > 0) {
    const first = payload.errors[0];
    throw new GraphqlError(
      first?.message ?? "Something went wrong.",
      first?.extensions?.code,
    );
  }

  if (!payload.data) {
    throw new GraphqlError("Empty response from server.");
  }

  return payload.data;
}
