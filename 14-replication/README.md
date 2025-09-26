# Replication in MongoDB

## The MongoDB Operation Log

### oplog

- The oplog (Operation Log) is a special collection that's know as a capped collection
- The oldest entries in this special collection are overwritten once its reaches capacity
- Helps
  - Recovering from a specific timestamp in the oplog
  - Check if the secondaries are lagging behind the primary
  - Determining the oplog window to avoid an initial sync when performing maintenance

![OpLog](../assets/oplog.png)

- oplog entries are idempotent
  - Any entry in the oplog can be applied once or several times in a row, with no difference to the final result
- 5% of available disk space with upper limit of 50GB

### Replication Lag

- Can be caused by
  - Network latency
  - Disk throughput
  - Long-running operations
  - Not having the appropriate write concerns

#### Recovery State

If some reason a secondary fall a bit too far behind the primary's oplog and can't catch up, it will enter into a recovery state

RECOVERING state:

- The member is eligible to vote but can't accept read operation
- An initial sync is the process of copying all data, including the oplog, from a replica set member
- Initial syncs are expensive in terms of network, disk and CPU

The following code shows how to retrieve the most recent entries in the oplog. First, insert multiple documents into the `sample_supplies` database to populate the `oplog` collection with data. To do so, use the following code:

```
use sample_supplies

db.sales.updateMany({}, {$inc: {"customer.satisfaction": 1}});
```

Then switch to the `local` database and examine its collections by using the following commands:

```
use local

show collections
```

Next, use the `find()` command on the `oplog.rs` collection. Query the namespace field, which is abbreviated with `"ns"`, followed by the name of the desired database and collection, by using dot notation.

Then, sort by the natural descending order by using the `$natural` operator followed by -1. Finally, limit the results to 5 by using `limit()` followed by 5. Here’s an example:

```
db.oplog.rs.find({"ns" : "sample_supplies.sales"}).sort({$natural: -1}).limit(5)
```

Use the `rs.printReplicationInfo()` command to retrieve information about the oplog, including its size and certain events. Here’s an example:

```
rs.printReplicationInfo()
```

Use the `rs.printSecondaryReplicationInfo()` command to retrieve information about the secondaries’ oplog:

```
rs.printSecondaryReplicationInfo()
```

## Read and Write Concerns with MongoDB Deployments

### Write Concerns

- Write concerns describes how many data-bearing members need to acknowledge a write before its considered complete
- Higher level of acknowledgement produce a stronger durability guarantee
- Durability guarantees that data that has been committed will not be lost in the event of a failover
- Options for write concerns
  - Majority(Default): A majority of members are required to acknowledge the write operation before it's complete
  - <number>: We can provide a write concerns with a number that represents the number of members needed to acknowledge a write operation

"Majority" write concerns

![Write Concerns](../assets/write-concerns.png)

Another way to set the write concerns is directly on a single operation like below

![Write Concerns Example](../assets/write-concerns-example.png)

- `writetimout`: Ensure write that our operation won't be blocked indefinitely

### Read Concerns

- Read concerns allow your application to specify a durability guarantee for the documents that are returned by a read operation
- Adjust the level of consistency and availability
- Choose between returning most recent data to the cluster or returning data committed by a majority of members
- Read concerns levels (Few below)
  - local: The default in MongoDB, which returns the most recent data
  - majority: Returns only data that has been acknowledged as written to a majority of members in a replica set
  - linearizable: Reflects all successful, majority-acknowledged write that completed before the start of the read operation
  - available: The same as local read concerns for replica sets

### Read Preferences

- Read preferences describes which members of a replica set you want to send read operation to
- Options
  - primary: All of the reads go to the primary member of the replica set
  - primaryPreferred: Attempts to read from primary, but if primary is unavailable, the operation can go to secondary
  - secondary: Read from secondaries
  - secodaryPreferred: Attempts to read from secondary, but if secondary if unavailable, the options can go to primary
  - nearest: Redirect all of your read to member with tge nearest network ping

NOTE: Reading from secondary is that you do have chance of returning stale data

The following code shows how to specify the write concern on an operation.

Use `insertOne()` to insert a document into a collection. Within the parentheses of `insertOne()`, include two documents: one that contains the document data, and one that specifies the write concern. In the following example, the second document sets the write concern to `"majority"` and the write timeout to 3000 milliseconds:

```
db.cats.insertOne({ name: "Mac", color: "black", age: 6 }, { writeConcern:
{ w: "majority" , wtimeout: 3000 } });
```

The following code shows how to set the default read and write concerns.

Use the `adminCommand()` to issue a command against the `admin` database. This command accepts a document. In this example, the document contains `defaultRWConcern`, which is set to 1 and specifies the command that’s being executed.

Next, set the `defaultReadConcern` level to `"majority"`, which returns only data that has been acknowledged as written to a majority of members in a replica set.

Finally, set the `defaultWriteConcern` level to `"majority"` so that a majority of members must acknowledge the write operation.

```
db.adminCommand({
    setDefaultRWConcern : 1,
    defaultReadConcern: { level : "majority" },
    defaultWriteConcern: { w: "majority" }
  })
```

To set the read preference, append it to the options in the connection string. In this example, we’re reading from the secondary. Additionally, we can set the time limit for how stale our data can be.

```
mongodb://db0.example.com,db1.example.com,db2.example.com/?replicaSet=myRepl&readPreference=secondary&maxStalenessSeconds=120
```

## Configuring a Replica Set in a MongoDB Deployment

Use the `db.hello()` command to retrieve information about a replica set, including:

- The host of each member
- The name of the replica set
- The name of the primary
- The election id
- The timestamps for when the last operation occurred and when it became durable

Here’s an example of the output:

```
{
topologyVersion: {
    processId: ObjectId("63fd0cd9a301ea9f0b1049d2"),
    counter: Long("6")
  },
hosts: [
    'mongod0.replset.com:27017',
    'mongod1.replset.com:27017',
    'mongod2.replset.com:27017'
  ],
  setName: 'mongodb-repl-example',
  setVersion: 1,
  isWritablePrimary: true,
  secondary: false,
  primary: 'mongod0.replset.com:27017',
  me: 'mongod0.replset.com:27017',
  electionId: ObjectId("7fffffff0000000000000003"),
  lastWrite: {
    opTime: { ts: Timestamp({ t: 1675469681, i: 1 }), t: Long("3") },
    lastWriteDate: ISODate("2023-02-04T00:14:41.000Z"),
    majorityOpTime: { ts: Timestamp({ t: 1675469681, i: 1 }), t: Long("3") },
    majorityWriteDate: ISODate("2023-02-04T00:14:41.000Z")
  },
  maxBsonObjectSize: 16777216,
  maxMessageSizeBytes: 48000000,
  maxWriteBatchSize: 100000,
  localTime: ISODate("2023-02-04T00:14:44.847Z"),
  logicalSessionTimeoutMinutes: 30,
  connectionId: 130,
  minWireVersion: 0,
  maxWireVersion: 17,
  readOnly: false,
  ok: 1,
    '$clusterTime': {
    clusterTime: Timestamp({ t: 1677542950, i: 6 }),
    signature: {
      hash: Binary(Buffer.from("fac842d36ee350c41d1aa908ba6d306f53afc514", "hex"), 0),
      keyId: Long("7148911878087901206")
    }
  },
  operationTime: Timestamp({ t: 1677542950, i: 6 })
}
```

To reconfigure a running replica set, use `rs.conf()`. Assign the `rs.conf()` command to a variable to retrieve the replica set configuration object:

```
config = rs.conf()
```

Set the priority of a replica set by assigning a priority value for each member. For example:

```
config.members[2].priority = 10
```

To add a new member to a replica set, define the new member’s `_id` and host name in an object. Then, push this new member to the `members` array in the configuration object. Here’s an example:

```
member = {"_id": 3, "host": "mongod3.replset.com:27017"}

config.members.push(member)
```

Alternatively, you can use the `rs.add()` wrapper followed by the host to add a member to the replica set. For example:

```
rs.add("mongod3.replset.com:27017")
```

To remove a member from a replica set, use the JavaScript `splice()` method. Pass in as arguments the index of the starting member and the number of elements being removed:

```
config.members.splice(1, 1)
```

Alternatively, you can use the `rs.remove()` wrapper followed by the host to remove a member from the replica set:

```
rs.remove("mongod1.replset.com:27017")
```

To apply the changes, use the `rs.reconfig()` command, passing in the `config` variable as an argument. For example:

```
rs.reconfig(config)
```

Use the `db.status()` command to retrieve the current status of a replica set, such as:

- The health of each member
- Whether a member is the primary or a secondary
- Information about operations

Note that this is not an exhaustive list. Here’s an example of output from the `db.status()` command:

```
{
  set: 'mongodb-repl-example',
  date: ISODate("2023-02-28T00:41:35.813Z"),
  myState: 1,
  term: Long("2"),
  syncSourceHost: '',
  syncSourceId: -1,
  heartbeatIntervalMillis: Long("2000"),
  majorityVoteCount: 2,
  writeMajorityCount: 2,
  votingMembersCount: 3,
  writableVotingMembersCount: 3,
  optimes: {
    lastCommittedOpTime: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
    lastCommittedWallTime: ISODate("2023-02-28T00:41:31.541Z"),
    readConcernMajorityOpTime: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
    appliedOpTime: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
    durableOpTime: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
    lastAppliedWallTime: ISODate("2023-02-28T00:41:31.541Z"),
    lastDurableWallTime: ISODate("2023-02-28T00:41:31.541Z")
  },
  lastStableRecoveryTimestamp: Timestamp({ t: 1677544861, i: 1 }),
  electionCandidateMetrics: {
    lastElectionReason: 'priorityTakeover',
    lastElectionDate: ISODate("2023-02-24T00:51:51.911Z"),
    electionTerm: Long("2"),
    lastCommittedOpTimeAtElection: { ts: Timestamp({ t: 1677199900, i: 1 }), t: Long("1") },
    lastSeenOpTimeAtElection: { ts: Timestamp({ t: 1677199900, i: 1 }), t: Long("1") },
    numVotesNeeded: 2,
    priorityAtElection: 10,
    electionTimeoutMillis: Long("10000"),
    priorPrimaryMemberId: 0,
    numCatchUpOps: Long("0"),
    newTermStartDate: ISODate("2023-02-24T00:51:52.276Z"),
    wMajorityWriteAvailabilityDate: ISODate("2023-02-24T00:51:53.386Z")
  },
  electionParticipantMetrics: {
    votedForCandidate: true,
    electionTerm: Long("1"),
    lastVoteDate: ISODate("2023-02-23T22:55:27.165Z"),
    electionCandidateMemberId: 0,
    voteReason: '',
    lastAppliedOpTimeAtElection: { ts: Timestamp({ t: 1677192915, i: 1 }), t: Long("-1") },
    maxAppliedOpTimeInSet: { ts: Timestamp({ t: 1677192915, i: 1 }), t: Long("-1") },
    priorityAtElection: 1
  },
  members: [
    {
      _id: 0,
      name: 'mongodb.repl.member.one:27017',
      health: 1,
      state: 2,
      stateStr: 'SECONDARY',
      uptime: 351979,
      optime: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
      optimeDurable: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
      optimeDate: ISODate("2023-02-28T00:41:31.000Z"),
      optimeDurableDate: ISODate("2023-02-28T00:41:31.000Z"),
      lastAppliedWallTime: ISODate("2023-02-28T00:41:31.541Z"),
      lastDurableWallTime: ISODate("2023-02-28T00:41:31.541Z"),
      lastHeartbeat: ISODate("2023-02-28T00:41:34.484Z"),
      lastHeartbeatRecv: ISODate("2023-02-28T00:41:35.787Z"),
      pingMs: Long("37"),
      lastHeartbeatMessage: '',
      syncSourceHost: 'mongodb.repl.member.three:27017',
      syncSourceId: 2,
      infoMessage: '',
      configVersion: 5,
      configTerm: 2
    },
    {
      _id: 2,
      name: 'mongodb.repl.member.three:27017',
      health: 1,
      state: 1,
      stateStr: 'PRIMARY',
      uptime: 352657,
      optime: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
      optimeDate: ISODate("2023-02-28T00:41:31.000Z"),
      lastAppliedWallTime: ISODate("2023-02-28T00:41:31.541Z"),
      lastDurableWallTime: ISODate("2023-02-28T00:41:31.541Z"),
      syncSourceHost: '',
      syncSourceId: -1,
      infoMessage: '',
      electionTime: Timestamp({ t: 1677199911, i: 1 }),
      electionDate: ISODate("2023-02-24T00:51:51.000Z"),
      configVersion: 5,
      configTerm: 2,
      self: true,
      lastHeartbeatMessage: ''
    },
    {
      _id: 3,
      name: 'mongodb.repl.member.two:27017',
      health: 1,
      state: 2,
      stateStr: 'SECONDARY',
      uptime: 343537,
      optime: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
      optimeDurable: { ts: Timestamp({ t: 1677544891, i: 1 }), t: Long("2") },
      optimeDate: ISODate("2023-02-28T00:41:31.000Z"),
      optimeDurableDate: ISODate("2023-02-28T00:41:31.000Z"),
      lastAppliedWallTime: ISODate("2023-02-28T00:41:31.541Z"),
      lastDurableWallTime: ISODate("2023-02-28T00:41:31.541Z"),
      lastHeartbeat: ISODate("2023-02-28T00:41:34.720Z"),
      lastHeartbeatRecv: ISODate("2023-02-28T00:41:34.206Z"),
      pingMs: Long("62"),
      lastHeartbeatMessage: '',
      syncSourceHost: 'mongodb.repl.member.one:27017',
      syncSourceId: 0,
      infoMessage: '',
      configVersion: 5,
      configTerm: 2
    }
  ],
  ok: 1,
  '$clusterTime': {
    clusterTime: Timestamp({ t: 1677544891, i: 1 }),
    signature: {
      hash: Binary(Buffer.from("65e1e3e9636a54a0af40f152c7f2f061466096a3", "hex"), 0),
      keyId: Long("7203488770547515397")
    }
  },
  operationTime: Timestamp({ t: 1677544891, i: 1 })
}
```

## Resources

Use the following resources to learn more about Replication with MongoDB:

Lesson 1: Introduction to Replication

- [Replication](https://www.mongodb.com/docs/manual/replication/)

Lesson 2: Replication in MongoDB

- [Replication in MongoDB](https://www.mongodb.com/docs/manual/replication/#replication-in-mongodb)
- [Replica Set Primary](https://www.mongodb.com/docs/manual/core/replica-set-primary/)
- [Replica Set Secondary Members](https://www.mongodb.com/docs/manual/core/replica-set-secondary/)

Lesson 3: Automatic Failover and Elections with MongoDB Deployments

- [Replica Set Elections](https://www.mongodb.com/docs/manual/core/replica-set-elections/)

Lesson 4: The MongoDB Operation Log

- [Replica Set Oplog](https://www.mongodb.com/docs/manual/core/replica-set-oplog/)
- [Check the Replication Lag](https://www.mongodb.com/docs/manual/tutorial/troubleshoot-replica-sets/#check-the-replication-lag)

Lesson 5: Read and Write Concerns with MongoDB Deployments

- [Write Concern](https://www.mongodb.com/docs/manual/core/replica-set-write-concern/)
- [Read Concern](https://www.mongodb.com/docs/manual/reference/read-concern/)
- [Read Preference](https://www.mongodb.com/docs/manual/core/read-preference/)

Lesson 6: Deploying a Replica Set in a MongoDB Deployment

- [Deploy a Replica Set](https://www.mongodb.com/docs/manual/tutorial/deploy-replica-set/)

Lesson 7: Configuring a Replica Set in a MongoDB Deployment

- [db.hello()](https://www.mongodb.com/docs/manual/reference/method/db.hello/)
- [Adjust Priority for a Replica Set Member](https://www.mongodb.com/docs/manual/tutorial/adjust-replica-set-member-priority/)
- [Configure Replica Set Tag Sets](https://www.mongodb.com/docs/manual/tutorial/configure-replica-set-tag-sets/)
- [rs.conf()](https://www.mongodb.com/docs/manual/reference/method/rs.conf/)
- [Add Members to a Replica Set](https://www.mongodb.com/docs/manual/tutorial/expand-replica-set/#overview)
- [Remove Members from a Replica Set](https://www.mongodb.com/docs/manual/tutorial/remove-replica-set-member/)
- [rs.status()](https://www.mongodb.com/docs/manual/reference/method/rs.status/)
