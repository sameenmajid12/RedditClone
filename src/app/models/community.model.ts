import { Post } from "./post.model";
import { User } from "./user.model";

export interface Community{
  id:string,
  posts:Post[],
  members:User[],
  name:string,
  createdAt:Date
}