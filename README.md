# MongoDB app

## Run it

Needs Node.js 20.19 or later (tested with Node 24) and a MongoDB server on `localhost:27017`, for example `docker run --rm -p 127.0.0.1:27017:27017 mongo:7`.

```sh
npm ci
node app.js
```

It inserts, finds, updates, deletes and indexes a few documents in the `myproject` database, prints the results and exits.
