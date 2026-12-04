# free signals: https://194-242-56-10.sslip.io/m/gh
"""Trading 212 broker connector.

Read-only account, portfolio, order, order-history, and instrument-metadata
access through Trading 212's public REST API. The public API does not expose a
runtime paper/live discriminator that this connector can verify, so order
placement and cancellation are intentionally disabled.
"""
