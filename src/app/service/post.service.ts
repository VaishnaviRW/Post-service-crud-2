import { Injectable } from '@angular/core';
import { Ipost, IpostRes } from '../model/post';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  editPost$:Subject<Ipost>=new Subject()
PostArr:Array<Ipost>= [
  {
    id: '101',
    title: 'Angular',
    content: 'Angular is a powerful TypeScript-based framework used to build dynamic and scalable web applications.'
  },
  {
    id: '102',
    title: 'Node JS',
    content: 'Node JS is a JavaScript runtime environment that allows developers to build fast server-side applications.'
  },
  {
    id: '103',
    title: 'React',
    content: 'React is a popular JavaScript library used for building interactive user interfaces and single-page applications.'
  },
  {
    id: '104',
    title: 'MongoDB',
    content: 'MongoDB is a NoSQL database that stores data in flexible JSON-like documents for better scalability.'
  },
  {
    id: '105',
    title: 'Express JS',
    content: 'Express JS is a lightweight web framework for Node JS that helps create APIs and web applications efficiently.'
  }
];
  constructor(

  ) { }

  fetchPost():Observable<Ipost[]>{
    return of(this.PostArr)
  }

  createpost(post:Ipost):Observable<IpostRes>{
    this.PostArr.push(post)
    let res={
      msg:`The Post ${post.title} is added successfully!!!`,
      data:post
    }
    return of(res)
  }

  removestd(remove:string): Observable<IpostRes> {
  let get_index = this.PostArr.findIndex(t => t.id === remove);
  let removestd = this.PostArr.splice(get_index, 1);

  return of({
    msg: `The student ${removestd[0].title} is removed successfully!!!`,
    data: removestd[0]
  })
  }

  updatePost(updatePost:Ipost):Observable<IpostRes>{
    let get_index=this.PostArr.findIndex(t=>t.id===updatePost.id)
    this.PostArr[get_index]=updatePost
    return of({
      msg:`the Post ${updatePost.title} is updated successfully!!!`,
      data:updatePost
    })
  }
}
