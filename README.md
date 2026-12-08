# The Daily Solana Research Formula — Entry 2

[![Bounty](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Nghyuu/u-cukimbekk-the-daily-solana-research-formula-6210d10f-entry/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![Reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/Nghyuu/u-cukimbekk-the-daily-solana-research-formula-6210d10f-entry/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A three-gate signal-triage formula for automating daily Solana market research and alerting. Gate 1 watches on-chain flow (Helius, Birdeye), Gate 2 demands price confirmation (Jupiter, spot move and volume thresholds), and Gate 3 enforces an alert budget with dedup and routing — plus a quiet-day rule and a violent-day circuit breaker.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/path/to/output node main.ts
```

Writes `entry.txt` (559 characters, no trailing newline) to `$MAKEFUN_OUTPUT_DIR`.

## License

MIT — see [LICENSE](LICENSE).
