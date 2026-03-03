import request from "supertest";
import App from "../src/core/App";

describe("Auth", () => {
  it.concurrent("should return 200 status code and message", async () => {
    const response = await request(new App().app).post("/api/user");
    expect(response.body).toEqual({
      statusCode: 200,
      data: [],
    });
  });
});