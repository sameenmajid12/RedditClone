import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Community } from '../../models/community.model';
import { Post } from '../../models/post.model';
import { PostCard } from '../../shared/post-card/post-card';
@Component({
  selector: 'app-community-page',
  imports: [PostCard],
  templateUrl: './community-page.html',
  styleUrl: './community-page.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class CommunityPage {
  community:Community = {
    id:'community1',
    name:"SecurityClearance",
    members:[],
    posts:[],
    createdAt:new Date(),
    communityIcon:'/images/community1.webp',
    coverPhoto:'/images/banner.jpg'
  }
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
        communityIcon:'/images/community1.jpg'
      },
      upvotes:10,
      downvotes:0,
      comments:["Nice!", "Very cool!"]
    };
}
