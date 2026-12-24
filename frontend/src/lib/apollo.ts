import { ApolloClient, ApolloLink, HttpLink, InMemoryCache } from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";

const CLIENT_TOKEN_KEY = "deblog_token";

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

export function getGraphqlEndpoint(): string {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_GRAPHQL_URL ?? "/api/graphql";
  }
  return (
    process.env.INTERNAL_GRAPHQL_URL ??
    `${process.env.BACKEND_ORIGIN ?? "http://localhost:8000"}/graphql`
  );
}

export function createApolloClient() {
  const httpLink = new HttpLink({
    uri: getGraphqlEndpoint(),
    credentials: "include",
    fetchOptions: { cache: "no-store" },
  });

  const authLink = new SetContextLink((prevContext) => {
    const token = getStoredToken();
    return {
      headers: {
        ...prevContext.headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };
  });

  return new ApolloClient({
    link: ApolloLink.from([authLink, httpLink]),
    cache: new InMemoryCache({
      typePolicies: {
        Blog: {
          keyFields: ["id"],
        },
      },
    }),
  });
}
