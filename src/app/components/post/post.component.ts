import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-post',
  imports: [],
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss'
})
export class PostComponent implements OnInit {

  @Input() post!: {title:string; body:string};

  randomPhotoUrl!:string;

  ngOnInit():void {
    this.generateRandomPhoto();
  }

  private generateRandomPhoto():void{
    const randomfeed = this.generateRandomNumber(1000);
    this.randomPhotoUrl=`https://picsum.photos/seed/${randomfeed}/50`;
  }

  private generateRandomNumber(max:number): number{
    
    return Math.floor(Math.random()*max);
  }


}
