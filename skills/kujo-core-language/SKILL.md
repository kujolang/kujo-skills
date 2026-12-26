---
name: kujo-core-language
description: Use this skill when writing, editing, explaining, or reviewing Kujo `.kujo` source code, including syntax, bindings, imports, functions, control flow, collections, truthiness, native search APIs, runtime errors, and VM-first execution defaults.
---

# Kujo Core Language

Use this as the default baseline for general Kujo coding tasks.

## Repo-Backed Defaults

- Write `.kujo` files using current syntax from `docs/LANGUAGE_SPEC.md` and canonical examples, not legacy expected-fail examples.
- Run ordinary scripts with `kujo run <file>`; VM is the default path.
- Use `--interpreter` only for explicit compatibility/debug isolation.
- Prefer `let` for immutable bindings, `mut` for bindings that are reassigned or mutated, and `const` for constants.
- `name := value` updates an existing mutable binding when present; otherwise it creates a mutable binding in the current scope.
- Quote strings explicitly. Unknown identifiers are runtime errors.
- Use `has_key`, `get`, or `get_default` before dictionary access that may be missing.
- Treat out-of-bounds array/string indexing, integer overflow, division by zero, and modulo by zero as runtime errors.

## Syntax Surfaces To Use

- Functions: `func name(args) { ... }`; fallthrough returns `null`.
- Async functions: `async func name(args) { ... }`; await promises explicitly when later code depends on completion.
- Detached work: `spawn { ... }` executes referenced transferable snapshots in both runtimes, has no join, and does not keep the process alive.
- Control flow: `if`/`else`, `while`, `loop`, `for item in values`, `match`, `try`/`except`, `throw`.
- Data: arrays (`[1, 2]`), dictionaries (`{"key": value}`), structs/enums where current examples/spec support them.
- Imports: `import module`, `from module import symbol`, and dotted imports such as `from src.util import value`.

## Truthiness

Falsey: `false`, `null`, `0`, `0.0`, `""`, `[]`, `{}`.

Truthy: all other values, including `"false"`.

`&&` and `||` short-circuit and return booleans.

## Native Search

- Use `kujo grep` for local text or byte searches; it returns 0 for a match or informational success, 1 for no result, and 2 for an error.
- Use `std.search` (`compile`, `visit`, `visit_file`, `visit_paths`, or `visit_files`) for in-process searches instead of launching a helper process. File and traversal functions require filesystem-read capability in restricted execution.
- Keep explicit limits in search options such as `max_bytes`, `max_matches`, `timeout_ms`, traversal `max_files`, and `max_filesize`; visitor callbacks can stop a scan by returning `false`.
- Treat the standalone `rg` compatibility executable as an opt-in experimental build, not as a normal installed Kujo command.

## Agent Gotchas

- Do not copy files listed as "Legacy or Expected-Fail Examples" in `examples/README_examples.md`.
- Predicate helpers such as `has_key`, `contains`, `starts_with`, and `ends_with` return `1`/`0`; compare explicitly.
- Collection helpers such as `push`, `insert`, `remove_at`, `concat`, `map`, and `filter` return new values; reassign the result.
- Imported functions must be exported from the source module.
- Generator aliases share progress; iteration is lazy; struct generator methods snapshot their receiver at invocation. Async generators remain explicitly unsupported.
- Kujo `v1.10.0` is the current published stable release with native and npm artifacts for Linux x64/arm64, macOS x64/arm64, and Windows x64. Use `docs/V1_SCOPE.md`, `docs/RELEASE_PROCESS.md`, and the release notes for compatibility boundaries and explicit deferrals instead of relying on version strings alone.
- Kujo's built-in package workflow is `kujo init`, `kujo package-add`, `kujo package-install`, and `kujo package-install --frozen`; Kennel owns public registry install and distribution, and `kujo package-publish` remains metadata preview only.

## Validation

For normal script work:

```bash
cargo run -- check path/to/file.kujo --quiet
cargo run -- run path/to/file.kujo
```

For changes affecting examples/docs:

```bash
cargo test --test docs_examples
cargo test --test readme_contracts
```

For runtime behavior changes:

```bash
cargo test --test vm_interpreter_parity_surfaces
cargo run -- test --runtime vm
cargo run -- test --runtime dual
```

## Sources Consulted

- Status: repo-backed: `README.md`, `AGENTS.md`, `CHANGELOG.md`, `docs/LANGUAGE_SPEC.md`, `docs/V1_SCOPE.md`, `docs/RELEASE_PROCESS.md`, `docs/RELEASE_NOTES_1_8.md`, `docs/RUNTIME_CONCURRENCY_COMPLETION.md`, `docs/V1_0_OFFICIAL_RELEASE_CHECKLIST.md`, `docs/VM_INTERPRETER_PARITY_MATRIX.md`, `docs/VM_INTERPRETER_MIGRATION_PLAYBOOK.md`.
- Status: repo-backed: `examples/README_examples.md`, `tests/docs_examples.rs`, `tests/vm_interpreter_parity_surfaces.rs`.
- Status: inferred; needs maintainer confirmation: prefer `let`/`mut`/`const` plus `:=` for new idiomatic code even though some examples still use legacy `=` style.
