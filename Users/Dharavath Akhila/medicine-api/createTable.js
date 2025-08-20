// createTable.js
import { CreateTableCommand } from "@aws-sdk/client-dynamodb";
import client from "./db.js"; // 👈 import the local client

async function createTable() {
  const params = {
    TableName: "Medicines",
    KeySchema: [{ AttributeName: "medicineId", KeyType: "HASH" }],
    AttributeDefinitions: [{ AttributeName: "medicineId", AttributeType: "S" }],
    BillingMode: "PAY_PER_REQUEST"
  };

  try {
    await client.send(new CreateTableCommand(params));
    console.log("✅ Table created successfully in DynamoDB Local");
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

createTable();
