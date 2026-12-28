# URL Shortener

A URL shortener built with Node.js, Express and MongoDB.

## Features
- Create short links
- Redirect to the original URL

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
| Method | Endpoint  | Description               |
|--------|-----------|---------------------------|
| POST   | /url      | Create a short URL        |
| GET    | /:shortId | Redirect to original URL  |

## Author
[Mahesh-codez](https://github.com/Mahesh-codez)