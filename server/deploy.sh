#!/bin/bash

echo "start building container ...."
docker-compose -p velora_app down -v
docker-compose -p velora_app up -d --build

echo "Deployment complete!"
