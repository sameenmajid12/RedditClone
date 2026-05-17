import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { Post } from '../../models/post.model';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-post-card',
  imports: [RouterLink],
  templateUrl: './post-card.html',
  styleUrl: './post-card.css',
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class PostCard {
  @Input() type!: string;
  @Input() post!: Post;
  get score():number{
    return this.post.upvotes - this.post.downvotes;
  }
}
