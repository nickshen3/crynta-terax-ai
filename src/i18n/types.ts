/** Supported languages. */
export type Lang = "en" | "zh";

/** A flat translation dictionary keyed by dot-notation paths. */
export type Locale = Record<string, string>;

/** Interpolation values, e.g. `{ name: "World" }` for `"Hello {name}"`. */
export type Vars = Record<string, string | number>;
