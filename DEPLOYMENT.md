# Deploy to Render and Vercel

Host the Express backend on Render and the React frontend on Vercel. MongoDB stores users and resume analysis. The Vercel API proxy forwards requests and the login cookie to Render so the browser can use the same site for the app and API.

## 1. Prepare your GitHub repository

Before pushing, make sure `Server/.env` and uploaded resumes are not included. The root `.gitignore` now ignores these files for future commits.

Some older PDFs in `Server/Uploads/` are already tracked. Ignoring them does not remove them from Git. To stop tracking them while keeping the local files, run from the project root:

```bash
git rm -r --cached -- Server/Uploads
git status
```

If private files or secrets were previously pushed, they may remain in Git history. Review that history before publishing. Rotate exposed secrets and remove sensitive history with the repository owner's approval.

Commit the project changes and push to a GitHub repository you control.

## 2. Set up MongoDB

Create a MongoDB database, for example in MongoDB Atlas. Create a database user with access to the application database and copy the connection string. In Atlas network access, allow connections from your Render service's outbound IP addresses. Keep the connection string private.

## 3. Deploy the backend on Render

1. In Render, choose **New → Web Service** and connect your GitHub repository.
2. Use these settings.

| Setting | Value |
| --- | --- |
| Runtime | Node |
| Root Directory | `Server` |
| Build Command | `npm ci` |
| Start Command | `node index.js` |

3. Add these environment variables in Render.

| Variable | Value |
| --- | --- |
| `NODE_VERSION` | `22` |
| `NODE_ENV` | `production` |
| `MONGO_URL` | Your MongoDB connection string |
| `JWT_SECRET` | A long, randomly generated secret |
| `GROQ_API_KEY` | Your Groq API key |
| `FRONTEND_URL` | Your Vercel site origin, added after step 4 |

Render supplies `PORT` automatically. Deploy the service and copy its HTTPS URL, such as `https://ai-career-api.onrender.com`. Opening that URL should show **Server is running**.

The optional `render.yaml` also provides these settings for a Render Blueprint. Supply the secret values in Render.

## 4. Deploy the frontend on Vercel

1. In Vercel, choose **Add New → Project** and import the same GitHub repository.
2. Set **Root Directory** to `client` and **Framework Preset** to Vite.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Add the server-side environment variable `BACKEND_URL` with your Render HTTPS URL, for example `https://ai-career-api.onrender.com`.
5. Leave `VITE_API_URL` unset for this deployment. The browser uses `/api` and the Vercel function forwards it to Render.
6. Deploy. Copy the production Vercel URL, such as `https://your-project.vercel.app`.
7. In Render, set `FRONTEND_URL` to that exact origin, without a path. Save and redeploy the backend.

For additional allowed origins, `FRONTEND_URL` accepts a comma-separated list. Use trusted origins only.

## 5. Test the deployed app

1. Open the Vercel production URL.
2. Sign up and sign in.
3. Open Profile and refresh the page.
4. Upload a PDF or DOCX up to 3 MB and check the analysis.
5. Search for jobs, request matches, and open Mock interview.

The `client/vercel.json` rewrite supports refreshing React routes such as `/dashboard/profile`. The `client/api/[...path].js` function forwards API requests and session cookies to Render.

## Troubleshooting

| Problem | Check |
| --- | --- |
| Render cannot start | Check build logs, `MONGO_URL`, database credentials, and Atlas network access. |
| API returns 503 | Check that `BACKEND_URL` is set in Vercel and redeploy the frontend after changing it. |
| API returns 502 or times out | Check Render logs and the service URL. A free Render service may need time to wake up. Retry once it is running. |
| Login does not stay signed in | Use the Vercel HTTPS URL. Check `NODE_ENV=production` on Render and ensure `VITE_API_URL` is unset so requests go through the proxy. |
| Browser reports CORS errors | Check `FRONTEND_URL` on Render and the API URL in browser network requests. Production requests should go to the Vercel site's `/api`. |
| Refreshing a dashboard URL fails | Confirm Vercel deployed from `client/` with `vercel.json` present. |
| Resume upload fails | Use a PDF or DOCX under 3 MB. Vercel functions have request-size limits. Check Render and Vercel logs. |
| AI features fail | Check `GROQ_API_KEY`, provider availability, and rate limits. |

## Hosting and privacy notes

- Render's default filesystem is temporary. This app processes uploads in the OS temporary directory, removes temporary files after analysis, and stores extracted text and results in MongoDB.
- The Vercel proxy forwards the session cookie over HTTPS. Keep `BACKEND_URL` server-side and never put secrets in variables prefixed with `VITE_`.
- Review provider data policies before sending real resumes to AI services.
- Render free services can spin down. Vercel functions have execution and request-size limits. Check your plan if long AI requests time out.
- Add production rate limits, monitoring, and appropriate data retention before serving real users.

## Official documentation

- [Render Express deployment](https://render.com/docs/deploy-node-express-app)
- [Render web services](https://render.com/docs/web-services)
- [Vercel Vite deployment](https://vercel.com/docs/frameworks/frontend/vite)
- [Vercel environment variables](https://vercel.com/docs/environment-variables)
- [Vercel function limits](https://vercel.com/docs/functions/limitations)
