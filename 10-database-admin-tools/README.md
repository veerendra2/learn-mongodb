# MongoDB Database Administrator Tools

## Backup Tools

mongodump:

- Use to back up the contents of simple cluster
- Suited for the transfer of small databases and/or collection from one cluster to another
- Not sutable for large deployments
- Can be used on standalone and replica sets but not sharded clusters
- Handle network partitions poorly; donsn't pick up after restart
- Doesn't contain index data

## Restore Tools

mongorestore:

- Utility that loads data from a `mongodump` into a MongoDB cluster
- Can used on standalone deployments and replica sets, but not sharded cluster
- Version compatibility between source and tagget cluster
- Version compatibility between `mongodump` and `mongorestore`
- Handle network partitions poorly; donsn't pick up after restart
- Limited support for point-in-time restore
- Does not update matching documents but does insert new ones
- Does not restore `system.profile`
- Can trigger index builds

## Data Export Tools

mongoexport:

- Exports data from a MongoDB collection to a JSON or CSV text files
- Can be used on standalone, replica set and sharded cluster deployment
- Coverts from MongoDB BSON to the text format you choose
- Depending upon the export option, type info can be lost during the coversion process
- Export to JSON in canonical mode to preserve rich BSON data types

The following command exports documents from the `transactions` collection in the `sample_training` database running on the cluster at the URI `"mongodb+srv://dbaTestAdmin@cluster1.xwgj1.mongodb.net/"`. The exported documents contain a field `transaction_count` where the value is greater than or equal to 50. The documents are exported to a file named `export.json` in canonical JSON format.

```bash
 mongoexport \
 -v \
 --collection transactions \
 --query '{"transaction_count": {"$gte": 50}}'
 --out export.json \
 --jsonFormat canonical \
 "mongodb+srv://dbaTestAdmin@cluster1.xwgj1.mongodb.net/sample_analytics”
```

The following options can be used with the mongoexport command. Check out the MongoDB documentation for more information.

```
 --collection
 --type
 --out
 --jsonFormat
 --query
```

## Data Import Tools

mongoimport:

- Supports onlt data files that are UTF-8 encoded
- The version of `mongoexport` should match the version of `mongoimport`
- JSON text files should be in Extended JSON 2.0 format, either canonical or relaxed
- Uses batching to efficiently load data
- Max batch size is 100,000 bulk insert/upsert

The following command imports the documents from the `export.json` file into a collection called `newCollection` in the test database at the URI `"mongodb+srv://dbaTestAdmin@cluster1.xwgj1.mongodb.net/"`. It drops existing data in the new collection before inserting the documents from the export file.

```bash
 mongoimport \
 -v \
 --collection newCollection \
 --type json \
 --mode insert \
 --drop \
 --file export.json \
 "mongodb+srv://dbaTestAdmin@cluster1.xwgj1.mongodb.net/test”
```

The following options can be used with the mongoimport command. Check out the MongoDB documentation for more information.

```
 --db
 --collection
 --type
 --mode
 --upsertFields
 --drop
 --file
```

## Diagnostic Tools

### mongostat

The following example uses `mongostat` to show the server statistics of a MongoDB cluster running at the URI `mongodb+srv://dbaTestAdmin@cluster0.mntqoh9.mongodb.net`.

```bash
mongostat “mongodb+srv://dbaTestAdmin@cluster0.mntqoh9.mongodb.net”
```

The next example demonstrates how to use `mongostat` to show the insert rate, query rate, and command rate in groups of three rows on the cluster running at the URI `"mongodb+srv://dbaTestAdmin@cluster1.xwgj1.mongodb.net/"`. This command also specifies that the server statistics should be updated every two seconds.

```bash
mongostat -o='host,opcounters.insert.rate()=Insert Rate,opcounters.query.rate()=Query Rate,opcounters.command.rate()=Command Rate'
--rowcount=3 "mongodb+srv://dbaTestAdmin@m0cluster-restored.iy0a1o4.mongodb.net"
2
```

The following options can be used with the mongostat command. Check out the MongoDB documentation for more information.

```
 --o
 --O
 --rowcount
```

### mongotop

- Tracks the amount if time a MongoDB instance spends reading and writing data per collection

The following command uses `mongotop` to output the read and write times of the cluster running at the URI "`mongodb+srv://dbaTestAdmin@cluster1.xwgj1.mongodb.net/"`. It polls every two seconds and shows the outputs in groups of three rows.

```bash
mongotop “mongodb+srv://dbaTestAdmin@cluster0.mntqoh9.mongodb.net” 2 --rowcount=3
```

The following options can be used with the mongotop command. Check out the MongoDB documentation for more information.

```bash
--rowCount
--json
```

### bsondump

- Reads BSON files such as those created by `mongodump`
- Diagnotic tools, not a tool for data ingestion or other applications uses

The following code uses `bsondump` to output the documents in the accounts.bson file in a readable JSON format.

```bash
bsondump --pretty accounts.bson
```

The next example uses bsondump with the debug option to see the different data types and sizes of the objects represented in the documents in the accounts.bson file.

```bash
bsondump --type=debug accounts.bson
```

The following options can be used with the bsondump command. Check out the [MongoDB documentation](https://www.mongodb.com/docs/database-tools/mongodump/) for more information.

```bash
--outFile
--pretty
--type
```

## MongoDB as a Filesystem

### GridFS

- A specification for storing files in a MongoDB databases (Designed to support storing file size more than 16MB)
- Files of any size are supports

![GridFS Image](../assets/gridfs.png)

mongofiles

- A utility that provides an interface between objects stored in your local files system to GridFS
- Specific commands to
  - Upload
  - Download
  - Delete
  - List

The following command adds a file called `myVideoFile.mp4` to our GridFS store on the `myFiles` database running on the cluster at the URI `"mongodb+srv://dbaTestAdmin@cluster1.xwgj1.mongodb.net/"`.

```bash
 mongofiles \
 -v \
 put myVideoFile.mp4 \
 “mongodb+srv://dbaTestAdmin@cluster0.mntqoh9.mongodb.net/myFiles”
```

The following options can be used with the `mongofiles` command. Check out the MongoDB documentation for more information.

```
 --db
 --local
 --replace
 --writeConcern
 --readPreference
```

### Limitation of GridFS

- Doesn not support multi-document transactions, i.e. not possible to update entire file **atomically**
- Can't query the contents of the files

## Resources

Use the following resources to learn more about the MongoDB Database Tools suite:

Lesson 1: Get Started with DBA Tools

- [Install MongoDB](https://www.mongodb.com/docs/manual/installation/)
- [The MongoDB Database Tools Documentation](https://www.mongodb.com/docs/database-tools/)

Lesson 2: Backup Tools

- [mongodump](https://www.mongodb.com/docs/database-tools/mongodump/#mongodb-binary-bin.mongodump)

Lesson 3: Restore Tools

- [mongorestore](https://www.mongodb.com/docs/database-tools/mongorestore/)

Lesson 4: Data Export Tools

- [mongoexport](https://www.mongodb.com/docs/database-tools/mongoexport/)

Lesson 5: Data Import Tools

- [mongoimport](https://www.mongodb.com/docs/database-tools/mongoimport/)

Lesson 6: Diagnostic Tools: mongostat

- [mongostat](https://www.mongodb.com/docs/database-tools/mongostat/)

Lesson 7: Diagnostic Tools: mongotop

- [mongotop](https://www.mongodb.com/docs/database-tools/mongotop/)

Lesson 8: Diagnostic Tools: bsondump

- [bsondump](https://www.mongodb.com/docs/database-tools/bsondump/)

Lesson 9: MongoDB as a Filesystem

- [mongofiles](https://www.mongodb.com/docs/database-tools/mongofiles/)
- [GridFS](https://www.mongodb.com/docs/manual/core/gridfs/)
