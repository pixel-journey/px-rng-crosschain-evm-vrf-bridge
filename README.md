# orng.wax ↔ Chainlink VRF request facade

Educational dual-backend randomness **plan**: preferred/fallback, capacity, gas bounds, once-fulfill. Unsent bodies only.

Callback gas of `49999` is refused and `50000` is kept. `2500001` is refused. Fulfilling a request does not free its seat: after `32` rows the next request is still `capacity`. [GAS-EDGE.md](GAS-EDGE.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Scope |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Tables |
| [TIPS.md](TIPS.md) | Design tips |
| [SECURITY.md](SECURITY.md) | Gaps |
| [SOURCES.md](SOURCES.md) | Links |

```bash
npm test
```

MIT — Pixel Journey
