#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m' # No Color

# Configuration
REGISTRY="registry-intl.cn-hongkong.aliyuncs.com"
NAMESPACE="dde"
REPOSITORY="explorer-demo-prod"
USERNAME="admin-2024@5515563560169140"
PASSWORD="EPFQCmEF9iSIvI3D"

# Get version using current date and time
VERSION=$(date +"%Y%m%d%H%M")-cicd

echo -e "${GREEN}Starting deployment process...${NC}"
echo -e "${GREEN}Using version: $VERSION${NC}"
echo -e "${GREEN}Image will be: $REGISTRY/$NAMESPACE/$REPOSITORY:$VERSION${NC}"

# Install dependencies
echo -e "${GREEN}Installing dependencies...${NC}"
yarn

if [ $? -ne 0 ]; then
    echo -e "${RED}Failed to install dependencies${NC}"
    exit 1
fi

# Build frontend
echo -e "${GREEN}Building frontend...${NC}"
yarn build

if [ $? -ne 0 ]; then
    echo -e "${RED}Failed to build frontend${NC}"
    exit 1
fi

# Login to Docker registry
echo -e "${GREEN}Logging in to Docker registry...${NC}"
echo $PASSWORD | docker login --username=$USERNAME $REGISTRY --password-stdin

if [ $? -ne 0 ]; then
    echo -e "${RED}Failed to login to Docker registry${NC}"
    exit 1
fi

# Build the Docker image
echo -e "${GREEN}Building Docker image...${NC}"
docker build -t $REGISTRY/$NAMESPACE/$REPOSITORY:$VERSION .

if [ $? -ne 0 ]; then
    echo -e "${RED}Failed to build Docker image${NC}"
    exit 1
fi

# Push the image
echo -e "${GREEN}Pushing image to registry...${NC}"
docker push $REGISTRY/$NAMESPACE/$REPOSITORY:$VERSION

if [ $? -ne 0 ]; then
    echo -e "${RED}Failed to push Docker image${NC}"
    exit 1
fi

echo -e "${GREEN}Successfully deployed version $VERSION${NC}" 