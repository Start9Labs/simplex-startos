# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Never recreate or relocate the fingerprints under `smp-configs`/`xftp-configs`, keep both interfaces `masked`, and keep the `main`, `conf`, `xftp`, `log` volumes declared.** The fingerprints are the server identities; the addresses embed `fingerprint:password`; the four volumes are read by the `6.5.2:1` migration. simplex-websocket-bridge-startos reads the `main`/`xftp` host ids and the `smp`/`xftp` interface ids, so renaming any of them breaks it.
- **The INI files use the codec in `fileModels/ini-lib.ts`.** A new key has to round-trip through it in both directions. The `[WEB]` block is modelled but unused; `interfaces.ts` holds the plan for turning the info page on.
