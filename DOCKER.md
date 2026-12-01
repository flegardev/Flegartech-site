# Docker

Build and preview the portfolio locally:

```sh
docker build -t flegartech-site .
docker run --rm -p 127.0.0.1:3000:3000 flegartech-site
```

Open http://localhost:3000. Existing deployment configuration can also build the application directly from source.
