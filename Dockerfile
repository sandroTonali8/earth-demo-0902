# 使用 nginx 镜像作为基础镜像
FROM nginx:latest

# 将自定义的 Nginx 配置文件复制到容器中
COPY nginx /etc/nginx

# 将网站文件复制到 Nginx 的默认服务目录
COPY dist /usr/share/nginx/html

# 暴露 80 端口
EXPOSE 80

# 使用正确的格式启动 Nginx
CMD ["nginx", "-g", "daemon off;"]
