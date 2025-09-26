# MongoDB Database Metrics & Monitoring

## Core Metrics

- Query targeting
- Storage
- CPU utilization
- Memory utilization
- Replication lag

### Query Targeting

- Read efficiency; by analyzing the ration of documents scanned to documents returned by a read operation
- Ideal ration is 1; every document scanned was returned
- Very high ration impacts performance
  - As the ratio increases, efficiency of the query decreases
- This metric help whether you need to optimize your queries and indexes

### Storage

- Writes are refused at out-of-capacity
- Key metrics
  - Disk space percentage free
  - Disk IOPS
  - Disk queue depth
  - Disk latency

### Memory

- Recommendation; System size with enough memory to hold all of the indexes
- Key metrics
  - System memory
  - Swap memory

### Replication lag

- Measures delay between the primary and the secondary
- Expressed in seconds
- Excessive replication lag can be significant issues that negatively impacts elections and distributed read consistency

## More Metrics

- Opcounters
- Network traffic
- Connections
- Tickets available

### Opcounter

- Number of operations per second run on a MongoDB process
- Mongodb tracks following operations
  - command
  - query
  - insert
  - delete
  - update
  - getMore

### Tickets Available

- Number of read and write operation available to the MongoDB storage engine
- When available tickets drop to zero, other operations must wait
- Slowdown of operation will impact application performance

## Resources

Use the following resources to learn more about Monitoring a MongoDB Deployment:

Lesson 1: Core Metrics

- [How to Monitor MongoDB](https://www.mongodb.com/basics/how-to-monitor-mongodb-and-what-metrics-to-monitor)
- [Review Available Metrics](https://www.mongodb.com/docs/atlas/review-available-metrics/#std-label-review-available-metrics)

Lesson 2: More Metrics

- [How to Monitor MongoDB](https://www.mongodb.com/basics/how-to-monitor-mongodb-and-what-metrics-to-monitor)
- [Review Available Metrics](https://www.mongodb.com/docs/atlas/review-available-metrics/#std-label-review-available-metrics)

Lesson 3: Monitoring M10+

- [Monitor Your Database Deployments](https://www.mongodb.com/docs/atlas/monitoring-alerts/)
- [Monitor Real-Time Performance](https://www.mongodb.com/docs/atlas/real-time-performance-panel/)
- [Replication Metrics Tab](https://www.mongodb.com/docs/atlas/review-replica-set-metrics/)
- [Atlas CLI: atlas metrics processes](https://www.mongodb.com/docs/atlas/cli/stable/command/atlas-metrics-processes/)

Lesson 4: Configure Alerts

- [Configure Atlas Alert Settings](https://www.mongodb.com/docs/atlas/configure-alerts/)
- [Review Alert Conditions](https://www.mongodb.com/docs/atlas/reference/alert-conditions/)
- [Atlas CLI: atlas alerts settings list](https://www.mongodb.com/docs/atlas/cli/stable/command/atlas-alerts-settings-list/)
- [Atlas CLI: atlas alerts settings create](https://www.mongodb.com/docs/atlas/cli/stable/command/atlas-alerts-settings-create/)
- [Atlas CLI: atlas alerts settings update](https://www.mongodb.com/docs/atlas/cli/stable/command/atlas-alerts-settings-update/)
- [Atlas CLI: atlas alerts settings delete](https://www.mongodb.com/docs/atlas/cli/stable/command/atlas-alerts-settings-delete/)

Lesson 5: Respond to Alerts

- [Resolve Alerts](https://www.mongodb.com/docs/atlas/alert-resolutions/)
- [Atlas CLI: atlas alerts list](https://www.mongodb.com/docs/atlas/cli/stable/command/atlas-alerts-list/)
- [Atlas CLI: atlas alerts acknowledge](https://www.mongodb.com/docs/atlas/cli/stable/command/atlas-alerts-acknowledge/)
- [Atlas CLI: atlas alerts unacknowledge](https://www.mongodb.com/docs/atlas/cli/stable/command/atlas-alerts-unacknowledge/)

Lesson 6: Integrations

- [Atlas Integrations](https://www.mongodb.com/docs/atlas/tutorial/third-party-service-integrations/)
- [Integrate with Prometheus](https://www.mongodb.com/docs/atlas/tutorial/prometheus-integration/)

Lesson 7: Self-Managed Monitoring

- [Cloud Manager](https://www.mongodb.com/docs/cloud-manager/application/)

Lesson 8: Command Line Metrics

- [serverStatus](https://www.mongodb.com/docs/manual/reference/command/serverStatus/)
- [currentOp](https://www.mongodb.com/docs/manual/reference/command/currentOp/)
- [killOp](https://www.mongodb.com/docs/manual/reference/command/killOp/)
