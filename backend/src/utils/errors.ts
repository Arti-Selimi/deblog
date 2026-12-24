import mercurius from "mercurius";

const { ErrorWithProps } = mercurius;

export function unauthenticated(message = "You must be signed in to do this.") {
  return new ErrorWithProps(message, { code: "UNAUTHENTICATED" }, 401);
}

export function forbidden(message = "You do not have permission to do this.") {
  return new ErrorWithProps(message, { code: "FORBIDDEN" }, 403);
}

export function notFound(message = "Resource not found.") {
  return new ErrorWithProps(message, { code: "NOT_FOUND" }, 404);
}

export function badInput(message: string) {
  return new ErrorWithProps(message, { code: "BAD_USER_INPUT" }, 400);
}
