# MongoDB Data Modeling Intro

> [MongoDB Data Modeling Intro](https://learn.mongodb.com/learn/course/introduction-to-mongodb-data-modeling/lesson-1-introduction-to-data-modeling/learn?client=customer)

## Data Modeling

> Data that is accessed together should be stored together

- Schema flexible; can do schema validation

## Types of Data Relationships

> Structure your data to match the ways that your application queries and update it!

See [Relationship](../1-document-model/README.md#data-relationships)

## Embedding Data in Documents

- Embedding (aka nested document) used when you have one-to-many, many-to-many relationships in the data that's being stored

One-to-Many Embedding example below

![embedding](../assets/embedding.png)

> _Data that is accessed together should be stored together_

- Aviods application joins
- Provides better performance for read operations
- Allow devs to update related data in a single write operation

### WARNING

- Embedded data into a single doc can createa large doc
- Large doc have read into memory in full, which can result in a slow application perfomance for your end user
- Continuosly adding data without limit creates "unbounded" document
- Unbounded document may exceed the BSON document threshold of 16 MB

## Referencing Data in Document

- Reference save the `_id` field of on document in another document as a link between the two
- Simple and sufficient for most cases
- Aka linking and normalization
- Avoid duplications of data
- Smaller documents
- Quering from multiple docs cost extra resources and impacts read operation

![embedding vs referencing](../assets/embedding-vs-referening.png)

## Scaling a Data Model

- Avoid "unbouded" documents

Unbouded doc example below

![unbounded doc](../assets/unbounded-doc.png)

## Common Schema Anti-Patterns

- Massive arrays
- Massive numver od collections
- Bloadted docs
- Unnecessary indexes
- Queries without indexes
- Data that's accessed together, but stored in different collections

## Tools in Atlas to find these anti-patterns

- Data Explorer
- Performance Advisor

## Resources

Use the following resources to learn more about the basics of data modeling:

- [Data Modeling Introduction](https://www.mongodb.com/docs/manual/core/data-modeling-introduction/?_ga=2.60935781.810066485.1665291537-836515500.1666025886)
- [Separating Data That is Accessed Together](https://www.mongodb.com/developer/products/mongodb/schema-design-anti-pattern-separating-data/?_ga=2.60935781.810066485.1665291537-836515500.1666025886)

- [Data Model Design](https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/)
- [Model Relationships Between Documents](https://www.mongodb.com/docs/v4.2/applications/data-models-relationships/?_ga=2.19332209.810066485.1665291537-836515500.1666025886)
- [Embedding MongoDB](https://www.mongodb.com/basics/embedded-mongodb?_ga=2.19332209.810066485.1665291537-836515500.1666025886)
- [MongoDB Schema Design Best Practices](https://www.mongodb.com/developer/products/mongodb/mongodb-schema-design-best-practices/?_ga=2.19332209.810066485.1665291537-836515500.1666025886)

- [Data Model Design](https://www.mongodb.com/docs/manual/data-modeling/schema-design-process/)
- [Model Relationships Between Documents](https://www.mongodb.com/docs/v4.2/applications/data-models-relationships/?_ga=2.19332209.810066485.1665291537-836515500.1666025886)

- [Embedding MongoDB](https://www.mongodb.com/basics/embedded-mongodb?_ga=2.19332209.810066485.1665291537-836515500.1666025886)
- [Model One-to-One Relationships with Embedded Documents](https://www.mongodb.com/docs/manual/tutorial/model-embedded-one-to-one-relationships-between-documents/?_ga=2.19332209.810066485.1665291537-836515500.1666025886)
- [Model One-to-Many Relationships with Embedded Documents](https://www.mongodb.com/docs/manual/tutorial/model-embedded-one-to-many-relationships-between-documents/?_ga=2.19332209.810066485.1665291537-836515500.1666025886)

- [Normalized Data Models](https://www.mongodb.com/docs/manual/data-modeling/#references)
- [Model One-to-Many Relationships with Document References](https://www.mongodb.com/docs/manual/tutorial/model-referenced-one-to-many-relationships-between-documents/?_ga=2.64006886.810066485.1665291537-836515500.1666025886)

- [Operational Factors and Data Models](https://www.mongodb.com/docs/manual/core/data-model-operations/?_ga=2.64006886.810066485.1665291537-836515500.1666025886)
- [Performance Best Practices: MongoDB Data Modeling and Memory Sizing](https://www.mongodb.com/blog/post/performance-best-practices-mongodb-data-modeling-and-memory-sizing?_ga=2.64006886.810066485.1665291537-836515500.1666025886)

- [A Summary of Schema Design Anti-Patterns and How to Spot Them](https://www.mongodb.com/developer/products/mongodb/schema-design-anti-pattern-summary/?_ga=2.64006886.810066485.1665291537-836515500.1666025886)
