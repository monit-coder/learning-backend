

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Express server with nodemon on `src/index.js`. This is the only script defined in package.json; there are no build, lint, or test scripts.
- `npx prettier --write <file>` — prettier is installed as a devDependency and can be run directly for formatting.

## Architecture

The app is an Express (ES modules, `"type": "module"`) backend for a video platform (DB name `videotube`).

- `src/index.js` — entry point: loads dotenv from `./.env`, connects to MongoDB via `connectDB()`, then starts the app on `PORT` (default 8000).
- `src/app.js` — creates the Express app. Mounts CORS (origin from `FRONTEND_URL`, credentials enabled), `express.json`/`urlencoded` (16kb limit), `cookie-parser`, and `express.static('public')`. Registers `userRouter` under `/api/v1/user`.
- `src/db/index.js` — `connectDB()` connects Mongoose to `${MONGODB_URI}/${DB_NAME}` and exits the process on failure.
- `src/routes/user.routes.js` — routes:
  - `POST /api/v1/user/register` — multer fields `avatar` (max 1) and `coverImage` (max 1), then `registerUser`.
  - `POST /api/v1/user/login` — `loginUser`.
  - `POST /api/v1/user/logout` — protected by `verifyJWT`, then `logoutUser`.
- `src/controllers/user.controller.js` — `registerUser` (avatar required, uploads to Cloudinary, creates user, returns without password/refreshToken), `loginUser` (validates credentials, issues access+refresh tokens as httpOnly cookies), `logoutUser` (clears refreshToken, clears cookies). Uses `genrateAccessAndRefreshToken` helper.
- `src/middlewares/auth.middleware.js` — `verifyJWT` reads accessToken from cookie or `Authorization: Bearer` header, verifies JWT, attaches `req.user`.
- `src/middlewares/multer.middleware.js` — `upload` stores files to `./public/temp` using original filename.
- `src/utils/cloudinary.js` — `uploadOnCloudinary(localFilePath)` uploads to Cloudinary (`resource_type: "auto"`) and deletes the temp file in `finally`.
- `src/utils/apiError.js` — `ApiError` class (statusCode, message, errors, success=false).
- `src/utils/apiResponse.js` — `ApiResponse` class (statusCode, message, data, success = statusCode < 400).
- `src/utils/asyncHandeler.js` — `asyncHandler(fn)` wraps async route handlers so rejections flow to Express error handling.
- `src/models/user.model.js` — `User` schema: username, email, fullname, avatar (required), coverImage, watchHistory (refs Video), password (hashed via bcrypt pre-save), refreshToken. Methods: `comparePassword`, `generateAccessToken`, `generateRefreshToken`.
- `src/models/video.model.js` — `Video` schema: videoFile, thumbnail, title, discription, duration, views, isPublished, owner (refs User); uses `mongoose-aggregate-paginate-v2` plugin.
- `src/constants.js` — exports `DB_NAME = "videotube"`.

## Environment

Required env vars (loaded from `./.env`): `PORT`, `MONGODB_URI`, `FRONTEND_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `ACCESS_TOKEN_SECRET`, `ACCESS_TOKEN_EXPIRE`, `REFRESH_TOKEN_SECRET`, `REFRESH_TOKEN_EXPIRE`.

Note: `auth.middleware.js` has a typo — `req.hader` should be `req.header` (line 8).
