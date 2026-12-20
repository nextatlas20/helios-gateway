# Changelog

All notable changes to `helios-gateway` are documented here.
This project follows a conventional-commit style release log.

## [2.7.0] - 2026-11-18

### Added
- **cache**: support tag-based invalidation (20b319b)
- **observability**: propagate traceparent headers (3e25c98)
- **ratelimit**: add sliding window limiter (6a9e0e9)
- **webhooks**: verify HMAC signatures (dc90fbd)

### Fixed
- **cache**: avoid stampede on cold keys (94799d7)
- **ratelimit**: reset counters on window rollover (47d8f85)

### Performance
- **cache**: pipeline invalidation batches (509e7c9)
- **router**: memoize compiled route regexes (295d2bd)

### Changed
- **auth**: consolidate token parsing helpers (939e529)

## [2.6.0] - 2026-09-15

### Added
- **metrics**: expose prometheus endpoint (2dc9f2e)

### Fixed
- **router**: normalize percent-encoded paths (083710b)

### Performance
- **cache**: batch redis mget lookups (cc96453)

### Changed
- **config**: split loader into modules (1c53b22)

## [2.5.0] - 2026-06-12

### Added
- **auth**: add JWT verification middleware (7517077)

### Fixed
- **router**: handle trailing slashes in route matching (6cc350b)

### Changed
- **cache**: extract cache key builder (fb290c9)
