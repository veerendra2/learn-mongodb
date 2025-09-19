# MongoDB Database Administrator Tools

## Backup Tools

mongodump:

- Use to back up the contents of simple cluster
- Suited for the transfer of small databases and/or collection from one cluster to another
- Not sutable for large deployments
- Can be used on standalone and replica sets but not sharded clusters
- Handle network partitions poorly; donsn't pick up after restart
- Doesn't contain index data