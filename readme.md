# Earth-explorer demo

## deploy

```bash
yarn run build
docker build -t . earth-explorer
docker run -d -p 8080:80 earth-explorer
```

访问http:localhost:8080
