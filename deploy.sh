#! /bin/bash

yarn run build

docker login registry-intl.cn-hongkong.aliyuncs.com -u dto-pd@5515563560169140 -p devops123
docker build . -t registry-intl.cn-hongkong.aliyuncs.com/dde/explorer-demo:latest
docker push registry-intl.cn-hongkong.aliyuncs.com/dde/explorer-demo:latest
