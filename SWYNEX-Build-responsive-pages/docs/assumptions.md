# Assumptions and decisions

- Source records are fictional practice examples supplied for this assignment.
- `service_id` is treated as text, not a number.
- `duration_min` means minutes.
- `price` has no currency specified; values are shown without a currency symbol.
- `available_slot` is kept as a supplied text value.
- For validation, duration must be a positive integer and price must be a non-negative numeric value. These are documented project validation rules, not additional claims about the source dataset.
- No missing values are replaced with invented values.
