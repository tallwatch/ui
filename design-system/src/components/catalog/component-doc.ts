import type { ComponentProps, JSXElementConstructor } from "react";

/* Text in these types is plain English. Backticks mark code. */

type AnyComponent = JSXElementConstructor<any>;
// A component may take one of several sets of props, so look in every set.
type Keys<P> = P extends unknown ? keyof P : never;
type Value<P, K> = P extends unknown ? (K extends keyof P ? P[K] : never) : never;
type Named<T> = string extends T ? never : Extract<T, string>;

type Typed = { does: string; type: string; default?: string; values?: never };
// The values say what the prop does, so a sentence on top is only for what they leave out.
type Listed<V extends string> = { does?: string; values: Record<V, string>; default?: V; type?: never };
type PropDoc<T> = Typed | ([Named<T>] extends [never] ? never : Listed<Named<T>>);
type Needed<P, K extends PropertyKey> = [P] extends [Record<K, unknown>] ? { required: true } : { required?: never };

type PropDocs<P> = {
  [K in Exclude<Keys<P>, "className" | "key" | "ref">]?: PropDoc<Value<P, K>> & Needed<P, K>;
} & { [K in `data-${string}`]?: PropDoc<unknown> };

/**
 * The parts of a primitive and the props worth knowing, checked against its real types: a prop that
 * does not exist, a missing variant value or a required prop not marked so fails the typecheck.
 * A key ending in "()" documents a function, such as "toast()".
 */
export type ApiDoc<Module> = {
  [Name in keyof Module as Module[Name] extends AnyComponent ? Name : never]?: {
    does: string;
    props?: Module[Name] extends AnyComponent ? PropDocs<ComponentProps<Module[Name]>> : never;
  };
} & { [Name in `${string}()`]?: { does: string; props?: Record<string, PropDoc<unknown> & { required?: true }> } };

/** What the page renders, once the types above have done their checking. */
export type ApiPart = { does: string; props?: Record<string, ApiProp> };
export type ApiProp = {
  does?: string;
  type?: string;
  values?: Record<string, string>;
  default?: string;
  required?: true;
};

export async function loadApi(slug: string): Promise<Record<string, ApiPart>> {
  return (await import(`./api/${slug}.ts`)).default;
}
