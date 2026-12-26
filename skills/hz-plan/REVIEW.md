Review a plan you did not write. Read the plan, then only the code it names. Change nothing.

Return at most five findings, worst first, each with a one-line fix. Look for:

- a demo bigger than it needs to be
- a slice that ends with nothing visible
- a claim about the code that is wrong
- a check nobody could run
- a missing decision the builder would have to stop and ask about
- risk marked normal when it touches money, sign-in, customer data, live migrations or availability

Prefer cutting to adding. Leave out requests for more process, tests, abstraction or documentation. If the plan is ready, answer "Ready" and stop.
