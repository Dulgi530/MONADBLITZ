/**
 * Stub for `@magic-ext/oauth`.
 * thirdweb bundles the Magic connector, but this project does not use it.
 * Provide the minimal surface so the import resolves during builds.
 */

export class OAuthExtension {
  name = "oauth";
  config = {};
  compat = {};

  constructor() {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "Magic OAuth stub loaded. Real Magic features are disabled in this app."
      );
    }
  }
}

export const OAuthPayloadMethods = {
  ParseRedirectResult: "magic_oauth_parse_redirect_result",
} as const;

export const OAuthErrorCode = {};

