// db.js
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
  region: "local",
  endpoint: "http://localhost:8000",  // 👈 Local DynamoDB
  credentials: {
    accessKeyId: "dummy",            // 👈 Required for SDK but ignored
    secretAccessKey: "dummy"
  }
});

const ddb = DynamoDBDocumentClient.from(client);
export default client; // use this for raw commands like CreateTable
export { ddb };        // use this for DocumentClient (Put, Get, Scan, etc.)
