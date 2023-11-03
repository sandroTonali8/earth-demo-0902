# 配置 Nginx 作为静态文件服务器
FROM nginx:alpine

# 复制 Vite 项目的构建结果到 Nginx
COPY dist/ /usr/share/nginx/html/

# 复制nginx.conf
COPY nginx.conf /etc/nginx/nginx.conf

# 暴露端口（根据您的项目需要进行修改）
EXPOSE 80

# 启动 Nginx
CMD ["nginx", "-g", "daemon off;"]