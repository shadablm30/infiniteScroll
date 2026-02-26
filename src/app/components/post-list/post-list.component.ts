import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { PostComponent } from '../post/post.component';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-list',
  imports: [CommonModule,PostComponent],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss'
})
export class PostListComponent implements OnInit {
   
  posts:any[] =[];
  loading = false;
  page =1 ;
  limit = 10;
  errorMessage ='';

  constructor(private postService:PostService){}

  ngOnInit():void{
    this.loadPost();
  }

  private handleError(error:any):void{
    console.error('Error fetching posts:',error);
    this.errorMessage ='Something went wrong while fetching post. Please try agian later!';
  }

  loadPost():void{
    this.loading = true;
    this.postService.getPosts(this.page , this.limit).subscribe({
      next:(newPost) => {
        if(newPost && newPost.length > 0 ){
          // append new posts to the existing list
          this.posts = [...this.posts, ... newPost];
          this.page ++;
          this.errorMessage='';
        }
      },
      error : (error) =>{
        this.handleError(error);
      },

      complete:() =>{
        this.loading =false;
      },
    });
  }

  @HostListener('window:scroll',[])
  onScroll():void{
    if(window.innerHeight + window.scrollY >= document.body.scrollHeight && !this.loading){
      this.loadPost();
    }
  }
  
}
