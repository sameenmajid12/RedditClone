import { Post } from "./post.model";
import { Community } from "./community.model";
export interface User{
  id:string,
  username:string,
  posts: Post[],
  communities:Community[]
}