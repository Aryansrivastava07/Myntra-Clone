import { userSchema } from "@/app/Types/User";
import userTable from "./users.json";

let Users: userSchema[] = [...userTable];
export default Users;
