# AI Planning Session Summary

**Session Goal:** Establish project boundaries, architecture, and tech stack.
**AI Assistant Used:** GitHub Copilot / Claude.

**Summary:**
I prompted the AI to suggest stack choices for a "simple task tracker". The AI provided NestJS, Express, and FastAPI options. We discussed the trade-offs of using a real database vs. memory/file storage. I guided the AI to select Express + JSON storage to adhere to assignment constraints. 
The AI successfully generated the base MVC folder structure, though I had to explicitly instruct it to separate the routes from the controller logic, as it initially proposed dumping everything into `server.js`.
