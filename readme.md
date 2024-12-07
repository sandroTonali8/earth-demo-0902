# Earth-explorer demo

## Development

```bash
# Install dependencies
yarn

# Start development server
yarn dev
```

## Build & Deploy

### Local Development Deploy

```bash
# Install dependencies
yarn

# Build the project
yarn build

# Build Docker image
docker build -t earth-explorer .

# Run Docker container
docker run -d -p 8080:80 earth-explorer

# Access the application
# Visit http://localhost:8080
```

### Production Deploy

使用部署脚本自动构建和推送到阿里云容器服务：

#### Windows 环境

```bash
# 使用 Git Bash
bash deploy.sh
```

#### Linux/Mac 环境

```bash
# 添加执行权限
chmod +x deploy.sh

# 运行部署脚本
./deploy.sh
```

部署脚本会自动执行以下步骤：

1. 安装项目依赖
2. 构建前端项目
3. 使用当前时间生成版本号（格式：YYYYMMDDHHMM-cicd）
4. 登录阿里云容器镜像服务
5. 构建 Docker 镜像
6. 推送镜像到阿里云仓库

镜像地址格式：

```
registry-intl.cn-hongkong.aliyuncs.com/dde/explorer-demo-prod:[版本号]
```

## Project Structure

```
src/
  ├── components/      # React components
  ├── services/        # API services
  ├── config/         # Configuration files
  └── ...
```
