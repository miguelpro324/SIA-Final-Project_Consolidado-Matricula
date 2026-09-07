# SIA-Final-Project_Consolidado-Matricula
Final Project of SIA

## Quick deployment guide

1. Clone the repository and enter the project directory.
2. Start the backend:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
3. Open a second terminal for the frontend scaffold:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Use the seeded demo credentials:
   - Admin: `admin` / `Admin1234!`
   - Student: `2026001` / `2026001`
5. The student flow is exposed at:
   - `POST /api/auth/login`
   - `GET /api/reportes/consolidado-matricula/me`
