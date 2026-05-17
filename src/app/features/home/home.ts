import { Component } from '@angular/core';
import { PostCard } from '../../shared/post-card/post-card';
import { Post } from '../../models/post.model';
@Component({
  selector: 'app-home',
  imports: [PostCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  post: Post = {
    id: '1',
    title: 'First Post',
    content: 'This is my first post.',
    createdAt: new Date(),

    author: {
      id: 'u1',
      username: 'john_doe',
      posts: [],
      communities: [],
    },

    postCommunity: {
      id: 'c1',
      name: 'Angular',
      createdAt: new Date(),
      posts: [],
      members: [],
      coverPhoto:'/images/banner.jpg',
      communityIcon:'/images/community1.webp'
    },
    upvotes:10,
    downvotes:0,
    comments:["Nice!", "Very cool!"]
  };
}
