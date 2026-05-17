import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Post } from '../../models/post.model';
import { PostCard } from '../../shared/post-card/post-card';
import { Location } from '@angular/common';
@Component({
  selector: 'app-post-page',
  imports: [PostCard],
  templateUrl: './post-page.html',
  styleUrl: './post-page.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PostPage {
  constructor(
    private route: ActivatedRoute,
    private location: Location,
    ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    console.log(id);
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
      communityIcon:'/images/community1.webp'
    },
    upvotes: 10,
    downvotes: 0,
    comments: ['Nice!', 'Very cool!'],
  };
  goBack(): void {
    this.location.back();
  }
}
