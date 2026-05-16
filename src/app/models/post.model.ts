import { Comment } from "./comment.model";
import { Community } from "./community.model"
import { User } from "./user.model"

export interface Post{
  id:string;
  title:string;
  content:string;
  author:User;
  postCommunity:Community;
  createdAt:Date;
  upvotes:number;
  downvotes:number;
  comments:string[];
}