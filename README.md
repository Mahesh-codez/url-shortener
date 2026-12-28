# URL Shortener

A REST API that creates short links, built with Node.js, Express and MongoDB using the MVC pattern.

## Features
- Generate a short ID for a URL
- Redirect from the short ID to the original URL
- Record the time of each visit

## Requirements
Node.js 20.6+ and MongoDB running locally

## Getting Started
```bash
git clone https://github.com/Mahesh-codez/url-shortener.git
cd url-shortener
npm install
copy .env.example .env
npm start
```
On Mac or Linux, use `cp` instead of `copy`.

## API Endpoints
| Method | Endpoint      | Description                  |
|--------|---------------|------------------------------|
| POST   | /url          | Create a short ID            |
| GET    | /url/:shortId | Redirect to the original URL |

## Example
`POST http://localhost:8000/url`
```json
{ "url": "https://github.com" }
```
Response:
```json
{ "id": "your-short-id" }
```
Then open `http://localhost:8000/url/your-short-id` in a browser.

Include `http://` or `https://` in the URL, or the redirect won't work properly.

## Author
[Mahesh-codez](https://github.com/Mahesh-codez)