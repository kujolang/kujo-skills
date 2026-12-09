# Kujo Skills hardening continuation

Reviewed main at `c9b84433bce2f715d183903e16e2b4e62e37e0a0`. Verified source and regression commit `4eb929e203278933edfb88f9001c9537cabf8ff8`.

| Finding | Evidence | Action |
| --- | --- | --- |
| Local Markdown links with a query were rejected. | The validator treated query parameters as part of the filename. A local fixture with `?plain=1` failed before the change. | Separate the query and fragment before percent-decoding the path. The release gate checks a real filename with an encoded separator and still rejects a missing path. |

The review covered portable skill metadata and installation, catalog and trigger fixture parity, source and link boundaries, and release readiness. Skill content, the catalog schema, package manifest, and installer interfaces are unchanged. No timing, size, or token improvement was measured.

`bash tests/release-readiness.sh` and `git diff --check` passed. The gate validated 136 skills, the launch preflight, generated artifacts, and temporary-profile video installation. The test uses local fixtures and requires no host installation or provider traffic.
