/**
 * @import { Foo, Bar as Baz } from "./mod"
 * @import * as ns from "./ns"
 * @import defer * as dns from "./dns"
 * @import { defer, source } from "./names"
 * @import { $foo as $bar } from "./dollar"
 * @import { "foo\"bar" as Escaped } from "./esc"
 * @import * as "ns" from "./ns-quoted"
 * @import { Foo } from "./mod" with { type: "json" }
 * @import { Inline } from "pkg" with { "resolution-mode": "import" } See {@link Inline}.
 * * Bullet item after import.
 * @import {
 *   Qux
 * } from "./multi"
 * @import { Multi }
 * from "./multi2"
 * @import { AfterFrom } from
 *   "./multi3"
 * @import
 * { Split } from "./split"
 * Plain description after import.
 * Resolves CSS @import rules.
 * Returns the list of resolved files.
 */
/**
 * @import { Unclosed
 * @returns {number} value
 */
/**
 * @import { Foo } from "./mod" with { type: "json"
 * @param {string} x
 */
/** @import { Unfinished */
/** @import { Foo } from "unclosed */
/** @import { Foo } from "./m" // note */
/** @import { Foo } from "mod" @type {Foo} */
/** @import { Foo; @type {Bar} */
/** @import { Foo } from "./mod"; see docs */
/**
 * @import { Foo } from "./mod\
 * @param x desc
 */
/** @import Foo from "\*/
/** @import { "*/ const s = "ok";
/** @import `foo */ const t = `ok`;
const x = 1;
