# MongoDB and the Document Model

## Document Overview

- BSON - Binary Formate, internal storage and transmissions
- Flexible schema
- Limits
  - Max doc size - 16 MB
  - Max 100 levels nesting

![Mongodb Doc](../assets/mongo-docs.png)

## Data Types

- Boolean
- Numbers
  - Integers -> Int32 & Int64
  - Floating -> Double & Decimal128
- Objects -> `{}`
- Array -> `[]`
- Dates
  - Epoch
- ObjectId
  - Every doc has `_id`
  - Unique ID

## Data Relationships

- Entities
  - Individual docs
- Attributs
  - Fields in docs

## Embedding and Referencing

- One-to-One
  - Can "embed" relationship field-value pair directly inside the doc
  - All relationship in single doc
    ![image](../assets/one-to-one.png)
- One-to-Many
  - If data too big or/and regular access these data independently we can reference
    ![image](../assets/one-to-many.png)
- Many-to-Many
  - Can be embed or reference
  - If data too big or/and regular access these data independently we can reference
    ![image](../assets/many-to-many.png)
  - Typically against bi-directional references due to maintenance
  - Reduce size
  - Increase complexity in queries

### Embedding vs Reference

- Embedding

  - Access as single unit
  - Small, fixed-size related data
  - Minimize database operation

- Reference

  - Large and complex datasets access independently - Large or likely to growing docs

- **Remember limitations**
  - Max doc size - 16 MB
  - Max 100 levels nesting

## Resources

Use the following resources to learn more about MongoDB and the document model:

- [Docs: MongoDB Use Cases](https://www.mongodb.com/solutions/use-cases)
- [Docs: Documents](https://www.mongodb.com/docs/manual/core/document/?_ga=2.255895437.706806599.1725377942-111431040.1723482672&_gac=1.82160356.1723663989.Cj0KCQjwq_G1BhCSARIsACc7Nxq3lo30uFfb8VbtUQ7hI6H-Rhn66cqZ1Sj26HA1GP03kdCJQYguFIcaAvjcEALw_wcB)
- [Docs: BSON Types](https://www.mongodb.com/docs/manual/reference/bson-types/?_ga=2.58158252.706806599.1725377942-111431040.1723482672&_gac=1.190127321.1723663989.Cj0KCQjwq_G1BhCSARIsACc7Nxq3lo30uFfb8VbtUQ7hI6H-Rhn66cqZ1Sj26HA1GP03kdCJQYguFIcaAvjcEALw_wcB)
- [Explaining BSON with Examples](https://www.mongodb.com/resources/languages/bson?_ga=2.66447400.706806599.1725377942-111431040.1723482672&_gac=1.81245669.1723663989.Cj0KCQjwq_G1BhCSARIsACc7Nxq3lo30uFfb8VbtUQ7hI6H-Rhn66cqZ1Sj26HA1GP03kdCJQYguFIcaAvjcEALw_wcB)
- [JSON and BSON](https://www.mongodb.com/resources/basics/json-and-bson?_ga=2.100648984.706806599.1725377942-111431040.1723482672&_gac=1.23390920.1723663989.Cj0KCQjwq_G1BhCSARIsACc7Nxq3lo30uFfb8VbtUQ7hI6H-Rhn66cqZ1Sj26HA1GP03kdCJQYguFIcaAvjcEALw_wcB)
- [Docs: Interact with Your Data in MongoDB Atlas](https://www.mongodb.com/docs/atlas/atlas-ui/)
- [Docs: Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/)
- [Embed or Reference Guidelines PDF](https://drive.google.com/file/d/1cm-wrPkiwPbgi7wF0sbKjqzmEo5X0Y2b/view?usp=drive_link)
- [Docs: Database References](https://www.mongodb.com/docs/manual/reference/database-references/)
- [Docs: Model one-to-one relationships with embedded documents](https://www.mongodb.com/docs/manual/tutorial/model-embedded-one-to-one-relationships-between-documents/?_ga=2.59804715.706806599.1725377942-111431040.1723482672&_gac=1.196064862.1723663989.Cj0KCQjwq_G1BhCSARIsACc7Nxq3lo30uFfb8VbtUQ7hI6H-Rhn66cqZ1Sj26HA1GP03kdCJQYguFIcaAvjcEALw_wcB)
- [Docs: Model one-to-many relationships with embedded documents](https://www.mongodb.com/docs/manual/tutorial/model-embedded-one-to-many-relationships-between-documents/?_ga=2.59804715.706806599.1725377942-111431040.1723482672&_gac=1.196064862.1723663989.Cj0KCQjwq_G1BhCSARIsACc7Nxq3lo30uFfb8VbtUQ7hI6H-Rhn66cqZ1Sj26HA1GP03kdCJQYguFIcaAvjcEALw_wcB)
- [Docs: Model one-to-many relationships with document references](https://www.mongodb.com/docs/manual/tutorial/model-referenced-one-to-many-relationships-between-documents/?_ga=2.59804715.706806599.1725377942-111431040.1723482672&_gac=1.196064862.1723663989.Cj0KCQjwq_G1BhCSARIsACc7Nxq3lo30uFfb8VbtUQ7hI6H-Rhn66cqZ1Sj26HA1GP03kdCJQYguFIcaAvjcEALw_wcB)
- [MongoDB University: Data Modeling Learning Path](https://learn.mongodb.com/learning-paths/data-modeling-for-mongodb)
