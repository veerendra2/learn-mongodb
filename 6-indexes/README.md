# Indexes

## Indexs in Collection

- Data structs for fast data retrieval
- Supports equality matches and range-based query operations and return sorted results
- With out indexes
  - MongoDB reads all docs
  - Sorts results in memory
- With indexes
  - MongoDB only fetches the docs id dentified by the index based on the query
- There is one default per collection, which includes only the `_id` field
- If we inset or update docs, we need to update the index data structure
- Delete unneccessary indexes
- Most common indexes types
  - Single field
  - Compound field

## Single Field Index

### Create a Single Field Index

Use `createIndex()` to create a new index in a collection. Within the parentheses of `createIndex()`, include an object that contains the field and sort order.

```
db.customers.createIndex({
  birthdate: 1
})
```

### Create a Unique Single Field Index

Add `{unique:true}` as a second, optional, parameter in `createIndex()` to force uniqueness in the index field values. Once the unique index is created, any inserts or updates including duplicated values in the collection for the index field/s will fail.

```
db.customers.createIndex({
  email: 1
},
{
  unique:true
})
```

MongoDB only creates the unique index if there is no duplication in the field values for the index field/s.

### View the Indexes used in a Collection

Use `getIndexes()` to see all the indexes created in a collection.

```
db.customers.getIndexes()
```

### Check if an index is being used on a query

Use `explain()` in a collection when running a query to see the Execution plan. This plan provides the details of the execution stages (IXSCAN , COLLSCAN, FETCH, SORT, etc.).

- The `IXSCAN` stage indicates the query is using an index and what index is being selected.
- The `COLLSCAN` stage indicates a collection scan is perform, not using any indexes.
- The `FETCH` stage indicates documents are being read from the collection.
- The `SORT` stage indicates documents are being sorted in memory.

```
db.customers.explain().find({
  birthdate: {
    $gt:ISODate("1995-08-01")
    }
  })
```

```
db.customers.explain().find({
  birthdate: {
    $gt:ISODate("1995-08-01")
    }
  }).sort({
    email:1
    })
```

## Multikey Index

- Any index where one of the index fields contains an array
- The array can hold nested objects or other fields types
- **In a compound index, only one field can be an array per index**

### Create a Single field Multikey Index

Use `createIndex()` to create a new index in a collection. Include an object as parameter that contains the array field and sort order. In this example `accounts` is an array field.

```
db.customers.createIndex({
accounts: 1
})
```

### View the Indexes used in a Collection

Use `getIndexes()` to see all the indexes created in a collection.

```
db.customers.getIndexes()
```

### Check if an index is being used on a query

Use `explain()` in a collection when running a query to see the Execution plan. This plan provides the details of the execution stages (`IXSCAN` , `COLLSCAN`, `FETCH`, `SORT`, etc.).

- The `IXSCAN` stage indicates the query is using an index and what index is being selected.
- The `COLLSCAN` stage indicates a collection scan is perform, not using any indexes.
- The `FETCH` stage indicates documents are being read from the collection.
- The `SORT` stage indicates documents are being sorted in memory.

```
db.customers.explain().find({
accounts: 627788
})
```

## Compound Index

### Create a Compound Index

Use `createIndex()` to create a new index in a collection. Within the parentheses of `createIndex()`, include an object that contains two or more fields and their sort order.

```
db.customers.createIndex({
  active:1,
  birthdate:-1,
  name:1
})
```

### Order of Fields in a Compound Index

The order of the fields matters when creating the index and the sort order. It is recommended to list the fields in the following order: Equality, Sort, and Range.

1. Equality: field/s that matches on a single field value in a query
2. Sort: field/s that orders the results by in a query
3. Range: field/s that the query filter in a range of valid values

The following query includes an equality match on the active field, a sort on birthday (descending) and name (ascending), and a range query on birthday too.

```
db.customers.find({
  birthdate: {
    $gte:ISODate("1977-01-01")
    },
    active:true
    }).sort({
      birthdate:-1,
      name:1
      })
```

Here's an example of an efficient index for this query:

```
db.customers.createIndex({
  active:1,
  birthdate:-1,
  name:1
})
```

### View the Indexes used in a Collection

Use `getIndexes()` to see all the indexes created in a collection.

```
db.customers.getIndexes()
```

### Check if an index is being used on a query

Use `explain()` in a collection when running a query to see the Execution plan. This plan provides the details of the execution stages (`IXSCAN` , `COLLSCAN`, `FETCH`, `SORT`, etc.). Some of these are:

- The `IXSCAN` stage indicates the query is using an index and what index is being selected.
- The `COLLSCAN` stage indicates a collection scan is perform, not using any indexes.
- The `FETCH` stage indicates documents are being read from the collection.
- The `SORT` stage indicates documents are being sorted in memory.

```
db.customers.explain().find({
  birthdate: {
    $gte:ISODate("1977-01-01")
    },
  active:true
  }).sort({
    birthdate:-1,
    name:1
    })
```

### Cover a query by the Index

An Index covers a query when MongoDB does not need to fetch the data from memory since all the required data is already returned by the index.

In most cases, we can use projections to return only the required fields and cover the query. Make sure those fields in the projection are in the index.

By adding the projection `{name:1,birthdate:1,\_id:0}` in the previous query, we can limit the returned fields to only `name` and `birthdate`. These fields are part of the index and when we run the `explain() `command, the execution plan shows only two stages:

- `IXSCAN` - Index scan using the compound index
- `PROJECTION_COVERED` - All the information needed is returned by the index, no need to fetch from memory

```
db.customers.explain().find({
  birthdate: {
    $gte:ISODate("1977-01-01")
    },
  active:true
  },
  {name:1,
    birthdate:1,
    _id:0
  }).sort({
    birthdate:-1,
    name:1
    })
```

## Deleting Indexes

- Index have a write costs
  - Every we insert docs or update them, the index key needs to be updated
- Too many indexes in a collection can affect system performance
- Before deleting an index, make sure the index is not being used
- Deleting an index that's that only index supporting a query will affect the performance of the query
- Recreating an index takes time and resources
- If we are not sure the index is needed, hide the index before deleting it
- Mongodb doesn't use hidden indexes in queries, but continous to update their keys

Redundent Index Example below, `username_1` becomes redundent, because it is already coverd in `username_1_active_1`

![redundent index](../assets/redundent-index.png)

### Delete an Index

Use `dropIndex()` to delete an existing index from a collection. Within the parentheses of `dropIndex()`, include an object representing the index key or provide the index name as a string.

Delete index by name:

```
db.customers.dropIndex(
  'active_1_birthdate_-1_name_1'
)
```

Delete index by key:

```
db.customers.dropIndex({
  active:1,
  birthdate:-1,
  name:1
})
```

### Delete Indexes

Use `dropIndexes()` to delete all the indexes from a collection, with the exception of the default index on `_id`.

```
db.customers.dropIndexes()
```

The `dropIndexes()` command also can accept an array of index names as a parameter to delete a specific list of indexes.

```
db.collection.dropIndexes([
  'index1name', 'index2name', 'index3name'
  ])
```

## Resources

Use the following resources to learn more about indexes in MongoDB:

- [MongoDB Docs: Indexes](https://www.mongodb.com/docs/manual/indexes/?_ga=2.67626584.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: Indexes Reference](https://www.mongodb.com/docs/manual/reference/indexes/?_ga=2.67626584.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: createIndex()](https://www.mongodb.com/docs/manual/reference/method/db.collection.createIndex/?_ga=2.67626584.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: Unique Indexes](https://www.mongodb.com/docs/manual/core/index-unique/?_ga=2.55479138.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: Measure Index Use](https://www.mongodb.com/docs/manual/tutorial/measure-index-use/?_ga=2.55479138.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: getIndexes()](https://www.mongodb.com/docs/manual/reference/method/db.collection.getIndexes/?_ga=2.55479138.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: Multikey Indexes](https://www.mongodb.com/docs/manual/core/index-multikey/?_ga=2.55479138.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: Compound Indexes](https://www.mongodb.com/docs/manual/core/index-compound/?_ga=2.55479138.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: Indexing Strategies](https://www.mongodb.com/docs/manual/applications/indexes/?_ga=2.55479138.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: dropIndex()](https://www.mongodb.com/docs/manual/reference/method/db.collection.dropIndex/?_ga=2.55479138.810066485.1665291537-836515500.1666025886)
- [MongoDB Docs: dropIndexes()](https://www.mongodb.com/docs/manual/reference/method/db.collection.dropIndexes/?_ga=2.55479138.810066485.1665291537-836515500.1666025886)
