# AI Usage Report

## Planning Phase
AI was instrumental in quickly outlining the project architecture and evaluating tech stack options. It helped structure the repository and define clear boundaries for a simple MVP.

## Coding Phase
Copilot and Claude significantly accelerated boilerplate generation (Express setup, router configuration). However, relying solely on AI for file-based persistence led to edge cases (like handling missing files) that required human intervention.

## Testing Phase
Generating unit tests with AI is highly efficient for covering happy paths and standard error codes (400, 404, 500). But state management in tests (resetting the JSON file before each test) had to be carefully reviewed and corrected manually to prevent tests from failing unpredictably.

## Conclusion
AI acts as a powerful multiplier for development speed but requires constant supervision, especially concerning application state, edge cases, and strict architectural constraints.
