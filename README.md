## Running with Docker

This project provides Dockerfiles for both the `adminpanel` and `foodies` applications, along with a Docker Compose configuration to orchestrate both services.

### Project-Specific Docker Requirements
- **Node.js Version:** Both services require Node.js `22.13.1-slim` (as specified by `ARG NODE_VERSION=22.13.1` in the Dockerfiles).
- **Build Tool:** Uses Vite for building and serving the production preview.
- **Dependencies:** Production dependencies are installed and dev dependencies are pruned for smaller images.

### Environment Variables
- No required environment variables are set by default in the Dockerfiles or Compose file. If you need to use environment variables, uncomment the `env_file` lines in the Compose file and provide the appropriate `.env` files in each service directory.

### Build and Run Instructions
1. **Ensure Docker and Docker Compose are installed.**
2. **Build and start the services:**
   ```sh
   docker compose up --build
   ```
   This will build and start both the `js-adminpanel` and `js-foodies` services.

### Service Ports
- **js-adminpanel:**
  - Exposes port `4173` (Vite preview server)
  - Accessible at `http://localhost:4173`
- **js-foodies:**
  - Exposes port `4173` internally, mapped to `4174` on the host to avoid port conflicts
  - Accessible at `http://localhost:4174`

### Special Configuration
- Both services run as non-root users for improved security.
- If you need to provide environment variables, create `.env` files in `adminpanel/` and/or `foodies/` and uncomment the `env_file` lines in the Compose file.
- The Compose file uses a custom bridge network (`appnet`) for service isolation and communication.

---
*This section was added to keep the Docker setup instructions up to date. Please refer to the above for running the project using Docker.*
