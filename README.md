# Mongodb Notes

> [MongoDB Database Admin Path (Self-Managed)](https://learn.mongodb.com/learn/learning-path/mongodb-database-admin-self-managed-path)

## Playground

```bash
docker compose up -d

docker exec -it mongo /bin/bash

mongosh -u ${MONGO_INITDB_ROOT_USERNAME} -p ${MONGO_INITDB_ROOT_PASSWORD}
```

Populating Dummy Data (Script)

```bash
npm init -y
npm install mongodb
node seed.js
```
