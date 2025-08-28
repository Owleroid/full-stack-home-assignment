import request from "supertest";
import express from "express";
import itemsRouter from "../routes/items";
import * as itemService from "../services/itemService";

// Mock the itemService
jest.mock("../services/itemService");

// Test data
const mockItems = [
  { id: 1, name: "Test Item 1", price: 10.99 },
  { id: 2, name: "Test Item 2", price: 20.99 },
];

const mockItem = { id: 1, name: "Test Item 1", price: 10.99 };

// Create Express app for testing
const app = express();
app.use(express.json());
app.use("/api/items", itemsRouter);

// Error handling middleware for tests
app.use(
  (
    err: any,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    res.status(err.status || 500).json({
      message: err.message || "Internal Server Error",
    });
  }
);

describe("Items API", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("GET /api/items", () => {
    it("should return all items when no query parameters are provided", async () => {
      // Mock the service response
      (itemService.findItems as jest.Mock).mockResolvedValue(mockItems);

      const response = await request(app).get("/api/items");

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockItems);
      expect(itemService.findItems).toHaveBeenCalledWith(undefined, undefined);
    });

    it("should filter items by search query", async () => {
      const query = "Test";
      (itemService.findItems as jest.Mock).mockResolvedValue([mockItem]);

      const response = await request(app).get(`/api/items?q=${query}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual([mockItem]);
      expect(itemService.findItems).toHaveBeenCalledWith(query, undefined);
    });

    it("should limit the number of returned items", async () => {
      const limit = 1;
      (itemService.findItems as jest.Mock).mockResolvedValue([mockItem]);

      const response = await request(app).get(`/api/items?limit=${limit}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual([mockItem]);
      expect(itemService.findItems).toHaveBeenCalledWith(undefined, limit);
    });

    it("should return 400 for invalid limit parameter", async () => {
      const response = await request(app).get("/api/items?limit=invalid");

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty("message");
      expect(itemService.findItems).not.toHaveBeenCalled();
    });
  });

  describe("GET /api/items/:id", () => {
    it("should return a single item by id", async () => {
      (itemService.findItemById as jest.Mock).mockResolvedValue(mockItem);

      const response = await request(app).get("/api/items/1");

      expect(response.status).toBe(200);
      expect(response.body).toEqual(mockItem);
      expect(itemService.findItemById).toHaveBeenCalledWith(1);
    });

    it("should return 404 when item is not found", async () => {
      (itemService.findItemById as jest.Mock).mockResolvedValue(null);

      const response = await request(app).get("/api/items/999");

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty("message");
      expect(itemService.findItemById).toHaveBeenCalledWith(999);
    });

    it("should return 400 for invalid id parameter", async () => {
      const response = await request(app).get("/api/items/invalid");

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty("message");
      expect(itemService.findItemById).not.toHaveBeenCalled();
    });
  });

  describe("POST /api/items", () => {
    const newItemData = { name: "New Item", price: 15.99 };
    const createdItem = { id: 3, ...newItemData };

    it("should create a new item", async () => {
      (itemService.createItem as jest.Mock).mockResolvedValue(createdItem);

      const response = await request(app).post("/api/items").send(newItemData);

      expect(response.status).toBe(201);
      expect(response.body).toEqual(createdItem);
      expect(itemService.createItem).toHaveBeenCalledWith(newItemData);
    });

    it("should return 400 for missing required fields", async () => {
      const response = await request(app)
        .post("/api/items")
        .send({ name: "Invalid Item" }); // Missing price

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty("message");
      expect(itemService.createItem).not.toHaveBeenCalled();
    });

    it("should return 400 for invalid price", async () => {
      const response = await request(app)
        .post("/api/items")
        .send({ name: "Invalid Item", price: -10 });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty("message");
      expect(itemService.createItem).not.toHaveBeenCalled();
    });

    it("should return 400 for invalid payload type", async () => {
      const response = await request(app)
        .post("/api/items")
        .send("not an object");

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty("message");
      expect(itemService.createItem).not.toHaveBeenCalled();
    });
  });
});
