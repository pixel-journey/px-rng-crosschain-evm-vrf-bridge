# 49999 gas is refused. A fulfilled request still uses a seat.

The Chainlink-shaped path accepts callback gas from `50000` through `2500000`.

| Gas | Result |
| --- | --- |
| `49999` | `bad gas` |
| `50000` | kept, not sent |
| `2500000` | kept |
| `2500001` | `bad gas` |

The table holds `32` requests. Fulfilling request `1` leaves it in the map, so the size is still `32` and the next request is still `capacity`. A fulfilled row does not free a seat.

This file does not call `orng.wax` or a VRF coordinator.
