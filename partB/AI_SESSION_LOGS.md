# AI Session Logs (Code Generation)

**Task:** Generate the MVC backend for the Task Tracker.
**AI Tool:** GitHub Copilot / Claude.

**Prompt 1:** "Generate an Express controller and a data model using fs/promises to store data in a `tasks.json` file. Include CRUD operations and a specific endpoint to mark a task as complete. Ensure it aligns with the REST principles."
**AI Output:** Provided the initial structure for `taskModel.js` and `taskController.js`.
**Human Intervention:** The AI initially forgot to handle the creation of `tasks.json` if it doesn't exist. I prompted it again to add an initialization function in the model to create an empty array if the file is missing.

**Prompt 2:** "Using the /test custom command rule we defined, write 10 robust Jest unit tests for this Express API using supertest."
**AI Output:** Generated `tasks.test.js`.
**Human Intervention:** I noticed the AI tests were polluting the `tasks.json` file. I added a `beforeEach` and `afterAll` hook to wipe the file clean between tests to ensure test isolation.

**Prompt 3:** "Generate the OpenAPI 3.0 yaml specification for these endpoints."
**AI Output:** Generated `openapi.yaml`.
