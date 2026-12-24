# AI Career Platform

**Live app:** [AI Career Platform](https://ai-career-platform-tau.vercel.app/)

For deployment instructions, see [Deploy to Render and Vercel](DEPLOYMENT.md).

Interview AI Career Studio is a web application that helps users review a resume, search for jobs, find matching jobs, and practice interviews using their saved resume.

## What you can do

- **Create an account and sign in** to access the dashboard.
- **Analyze a resume** to see scores, strengths, areas to improve, missing skills, and suggestions.
- **Search jobs** using JobsForce India listings and filters such as location and work mode.
- **Match jobs** using the skills and experience in your latest saved resume.
- **Practice interviews** with five questions generated from your latest saved resume. Enter written answers and request feedback.
- **View your profile** with your name, email, and account creation date.

## How the project works

The project has two applications.

| Folder | Purpose |
| --- | --- |
| `client/` | React frontend. Displays pages and sends requests to the backend. |
| `Server/` | Express backend. Handles requests, accesses MongoDB, and calls external services. |

```text
Browser → React page → Express route → Controller
                                         ├─ MongoDB
                                         ├─ Groq AI
                                         └─ JobsForce India
```

### A few terms

| Term | Meaning |
| --- | --- |
| Component | A piece of the screen, such as the login form. |
| Route | A URL and the function that handles a request to it. |
| Controller | The code that decides what to do with a request. |
| Service | Reusable code for work such as calling an API. |
| Agent | An AI model configured with instructions and, where needed, tools. |
| Model | A description of data stored in MongoDB. |
| Middleware | Code that runs before a route handler, such as a login check. |

## Run locally

### 1. Install the prerequisites

You need Node.js and npm, a MongoDB database, and a Groq API key for AI features. Node.js 22.12 or newer is recommended for the installed Vite version. You can use a local MongoDB instance or MongoDB Atlas.

Check Node and npm in a terminal:

```bash
node --version
npm --version
```

### 2. Install dependencies

From the project root, run:

```bash
cd Server
npm ci
cd ../client
npm ci
```

### 3. Configure the backend

Create a file named `Server/.env` with your own values. The following values are examples or placeholders.

```dotenv
MONGO_URL=mongodb://127.0.0.1:27017/ai_career_platform
JWT_SECRET=replace_with_a_long_random_secret
GROQ_API_KEY=replace_with_your_groq_api_key
PORT=5000
NODE_ENV=development
```

| Variable | Purpose |
| --- | --- |
| `MONGO_URL` | MongoDB connection string. Use your Atlas connection string if applicable. |
| `JWT_SECRET` | Secret used to sign and verify login tokens. |
| `GROQ_API_KEY` | Key for resume analysis, interview generation, and job matching agents. |
| `PORT` | Backend port. The default is 5000. |
| `NODE_ENV` | Controls environment behavior, including the secure cookie setting in production. |

Keep `.env` private. The server uses it through dotenv. Never paste real API keys or database credentials into frontend files or commit them to Git.

The upload middleware uses the operating system's temporary directory. Uploaded files are removed after processing. Start the backend from the `Server` directory.

### 4. Start the backend

In a terminal from the project root:

```bash
cd Server
npm start
```

The server connects to MongoDB before listening on port 5000 by default. The `start` script uses nodemon to restart it when files change.

### 5. Start the frontend

In a second terminal from the project root:

```bash
cd client
npm run dev
```

Open the URL printed by Vite, normally [http://localhost:5173](http://localhost:5173). The frontend currently expects the API at `http://localhost:5000/api/`. The backend allows requests from `http://localhost:5173`. If you change either address, update `client/src/services/api.js` and the CORS configuration in `Server/index.js` as needed.

### 6. Try the app

1. Create an account and sign in.
2. Open **Resume review**, upload a PDF or DOCX with selectable text, and analyze it.
3. Open **Job match** to search listings or request matches based on your saved resume.
4. Open **Mock interview** to generate questions from the latest saved resume.
5. Open **Profile** to view your account details.

Use a PDF or DOCX file up to 3 MB for analysis.

## Frontend file guide

### Pages and components

| File | What it does |
| --- | --- |
| `client/index.html` | HTML entry point. Loads the React application into the root element. |
| `client/src/main.jsx` | Defines page URLs and renders the matching React components. |
| `client/src/App.jsx` | Wraps pages with the navbar and toast notifications. |
| `client/src/LandingPage.jsx` | Public home page with feature information and navigation buttons. |
| `client/src/Navbar.jsx` | Top navigation for public pages and the workspace. |
| `client/src/Login.jsx` | Sign-in form. Sends credentials to the login API. |
| `client/src/Signup.jsx` | Registration form with field validation. |
| `client/src/Dashboard.jsx` | Dashboard sidebar, header, and content area. |
| `client/src/DashboardContent.jsx` | Dashboard overview and links to career tools. |
| `client/src/ResumeUpload.jsx` | Uploads a resume and loads the saved review. |
| `client/src/ResumeAnalysis.jsx` | Displays scores, strengths, and suggestions. |
| `client/src/JobMatch.jsx` | Search filters, job cards, and personalized matches. |
| `client/src/MockInterview.jsx` | Loads resume-based questions, collects answers, and displays feedback. |
| `client/src/Profile.jsx` | Displays authenticated account details. |
| `client/src/RequireAuth.jsx` | Checks the session before opening dashboard pages. |

### Frontend support files

| File | What it does |
| --- | --- |
| `client/src/services/api.js` | Shared Axios client. Sends cookies with requests and handles expired sessions. |
| `client/src/services/authRedirect.js` | Builds a sign-in URL and validates the return path. |
| `client/src/index.css` | Imports Tailwind CSS. |
| `client/src/App.css` | Empty stylesheet at present. |
| `client/src/assets/` | Local image assets. |
| `client/public/` | Static files, including the favicon and icons. |
| `client/vite.config.js` | Configures Vite, React, and Tailwind. |
| `client/vercel.json` | Configures Vercel rewrites for the React router. |
| `client/api/[...path].js` | Proxies production API requests to Render and forwards the session cookie. |
| `client/eslint.config.js` | Configures frontend lint checks. |
| `client/README.md` | Original Vite template notes. |

## Backend file guide

### Server and routes

| File | What it does |
| --- | --- |
| `Server/index.js` | Starts Express, connects MongoDB, configures middleware, and mounts routes. |
| `Server/Routes/authRoutes.js` | Registration, login, and session endpoints. |
| `Server/Routes/userRoutes.js` | Profile endpoint. |
| `Server/Routes/resumeRoutes.js` | Upload, latest review, and dismiss-review endpoints. |
| `Server/Routes/jobRoutes.js` | Public search and authenticated matching endpoints. |
| `Server/Routes/interviewRoutes.js` | Authenticated question-generation and feedback endpoints. |

### Controllers

| File | What it does |
| --- | --- |
| `Server/Controllers/authController.js` | Registers users, hashes passwords, verifies login, and issues a JWT cookie. |
| `Server/Controllers/userController.js` | Returns the signed-in user's profile without the password. |
| `Server/Controllers/resumeController.js` | Extracts PDF or DOCX text, requests AI analysis, and saves the resume and results. |
| `Server/Controllers/jobController.js` | Validates search filters and runs the matching agent for the signed-in user. |
| `Server/Controllers/interviewController.js` | Loads the user's latest resume, requests questions, and accepts answers for feedback. |

### Database and middleware

| File | What it does |
| --- | --- |
| `Server/models/User.js` | Defines user name, email, password hash, and timestamps. |
| `Server/models/Resume.js` | Defines the owner, extracted text, analysis, filename, and timestamps. |
| `Server/middleware/authmiddleware.js` | Verifies the JWT cookie and attaches the user to the request. |
| `Server/middleware/uploadmiddleware.js` | Uses Multer to accept and save uploaded files. |
| `Server/Uploads/` | Contains older uploaded files. These files can contain personal information. |

### AI agents, services, and tools

| File | What it does |
| --- | --- |
| `Server/agents/jobMatching-agent.js` | Configures an agent to read resume skills, search for jobs, and rank matches. |
| `Server/agents/mockInterview-agent.js` | Configures an agent to write five questions based on the resume. |
| `Server/services/jobMatching.js` | Searches JobsForce India, extracts skills, and normalizes listings. |
| `Server/services/mockInterviewService.js` | Runs the interview agent and requests feedback on answers. |
| `Server/tools/getKeywordforsearch.js` | Gives the job agent access to the signed-in user's resume and skills. |
| `Server/tools/searchForjob.js` | Gives the job agent a tool to search JobsForce India. |

The backend uses the OpenAI-compatible Groq endpoint for AI calls. The agents use the OpenAI Agents SDK. The resume analyzer and interview feedback use the OpenAI SDK configured for Groq.

## API endpoints

All paths below start with `/api`. Protected endpoints require a valid sign-in cookie.

| Method | Path | Purpose | Sign-in required |
| --- | --- | --- | --- |
| POST | `/auth/register` | Create an account | No |
| POST | `/auth/login` | Sign in | No |
| GET | `/auth/session` | Check the session | Yes |
| GET | `/user/profile` | Get account details | Yes |
| POST | `/resumes/upload` | Upload and analyze a resume | Yes |
| GET | `/resumes/latest` | Get the latest visible review | Yes |
| PATCH | `/resumes/:id/dismiss` | Dismiss a review from the upload screen | Yes |
| GET | `/jobs/search` | Search JobsForce India listings | No |
| POST | `/jobs/matches` | Generate resume-based job matches | Yes |
| POST | `/interviews/questions` | Generate questions from the latest saved resume | Yes |
| POST | `/interviews/feedback` | Evaluate the five written answers | Yes |

For upload, send multipart form data with the field name `resume`. Registration accepts `name`, `email`, and `password`. Login accepts `email` and `password`. Job search accepts filters such as `q`, `city`, `state`, `work_mode`, `job_type`, and `page`.

## Example flows

### Resume review

1. The user chooses a file in `ResumeUpload.jsx`.
2. The frontend sends it to `POST /api/resumes/upload`.
3. Authentication middleware checks the user and upload middleware saves the file.
4. The controller extracts text, requests AI analysis, and saves the result in MongoDB.
5. `ResumeAnalysis.jsx` shows the returned scores and suggestions.

The **Upload another resume** button dismisses the displayed review and opens the upload form. The saved resume remains in MongoDB until separately removed.

### Job matching

1. The user opens the matching tab in `JobMatch.jsx`.
2. The backend receives `POST /api/jobs/matches`.
3. The job agent reads the latest resume and searches JobsForce India through its tools.
4. The agent selects suitable listings and the page displays them.

The regular search tab uses `GET /api/jobs/search` with the filters entered by the user.

### Mock interview

1. Opening `MockInterview.jsx` triggers `POST /api/interviews/questions`.
2. The controller retrieves the signed-in user's latest saved resume.
3. The interview service runs the agent and returns five questions.
4. The user answers each question and submits the answers for feedback.
5. The page shows a practice score and suggestions. If no saved resume exists, it offers a link to upload one.

## Project commands and configuration

| Command | Run from | Purpose |
| --- | --- | --- |
| `npm start` | `Server/` | Start the backend with nodemon. |
| `npm run dev` | `client/` | Start the frontend development server. |
| `npm run build` | `client/` | Build the frontend into `dist/`. |
| `npm run preview` | `client/` | Preview the production build locally. |
| `npm run lint` | `client/` | Run ESLint. |

Both folders contain `package.json` for dependencies and scripts and `package-lock.json` for locked dependency versions. Their `.gitignore` files exclude selected generated or private files. The backend test script is currently a placeholder.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| Backend does not start | Check `MONGO_URL`, database availability, and `Server/.env`. |
| Frontend cannot reach the API | Confirm the backend is running on port 5000 and the frontend is on `http://localhost:5173`. Check CORS and the API base URL. |
| Redirected to sign in | Sign in again. The session cookie may have expired. |
| Resume analysis fails | Use a PDF or DOCX with readable text. Check the Groq key and backend logs. Scanned PDFs may need OCR before upload. |
| Mock interview requests a resume | Upload and analyze a resume while signed in. |
| Job listings or matches fail | JobsForce India or the AI service may be unavailable or rate-limited. Check backend logs and retry. |
| AI response is invalid | Retry and check the backend error. AI responses can fail JSON validation. |

## Privacy and deployment notes

- Resumes contain personal data. The repository currently includes uploaded PDF files. Review them before sharing the repository and keep future uploads out of Git.
- Keep API keys and database credentials in environment variables. Rotate any credentials that have been exposed.
- Resume text is sent to the configured AI provider for analysis and personalized interviews. Review the provider's data handling before using real candidate data.
- For production, configure HTTPS, secure cookies, trusted frontend origins, upload limits, storage access, and rate limiting. The current API URL and CORS origin are set for local development.
