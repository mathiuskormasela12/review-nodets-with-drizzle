import Service from "../core/Service";
import db from "../models/db"
import { usersTable } from "../models/schema";

class UserService extends Service {
  public async getAllUsers() {
    const users = await db.select({
      id: usersTable.id,
      first_name: usersTable.first_name,
      last_name: usersTable.last_name,
      dob: usersTable.dob,
      email: usersTable.email,
    }).from(usersTable);

    if(users.length === 0) {
      return {
        statusCode: 404,
        message: "No users found",
        data: [],
      }
    }

    return {
      statusCode: 200,
      message: "Users fetched successfully",
      data: users,
    }
  };

  public async createUser(data: typeof usersTable.$inferInsert) {
    const user = await db.insert(usersTable).values(data);

    return {
      statusCode: 201,
      message: "User created successfully",
      data: user,
    }
  }
}

export default UserService;