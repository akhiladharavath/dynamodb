// models/medicineModel.js
import ddb from "../db.js";
import { PutCommand, GetCommand, ScanCommand, UpdateCommand, DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

const TABLE_NAME = "Medicines";

// Create
export async function createMedicine(data) {
  const item = {
    medicineId: uuidv4(),
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await ddb.send(new PutCommand({ TableName: TABLE_NAME, Item: item }));
  return item;
}

// Get All
export async function getAllMedicines() {
  const result = await ddb.send(new ScanCommand({ TableName: TABLE_NAME }));
  return result.Items;
}

// Get One
export async function getMedicine(id) {
  const result = await ddb.send(new GetCommand({
    TableName: TABLE_NAME,
    Key: { medicineId: id }
  }));
  return result.Item;
}

// Update
export async function updateMedicine(id, data) {
  const params = {
    TableName: TABLE_NAME,
    Key: { medicineId: id },
    UpdateExpression: "set #name = :name, price = :price, updatedAt = :updatedAt",
    ExpressionAttributeNames: { "#name": "medicine_name" },
    ExpressionAttributeValues: {
      ":name": data.medicine_name,
      ":price": data.price,
      ":updatedAt": new Date().toISOString()
    },
    ReturnValues: "ALL_NEW"
  };

  const result = await ddb.send(new UpdateCommand(params));
  return result.Attributes;
}

// Delete
export async function deleteMedicine(id) {
  await ddb.send(new DeleteCommand({
    TableName: TABLE_NAME,
    Key: { medicineId: id }
  }));
  return { message: "Medicine deleted" };
}
