import {Component, inject} from '@angular/core';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {CategoryResponse} from '../../core/model/category';
import {CategoryService} from '../../core/services/category.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-single',
  imports: [
    NgIf,
    RouterLink
  ],
  templateUrl: './single.component.html',
  styleUrl: './single.component.css'
})
export class SingleComponent {
  route: ActivatedRoute = inject(ActivatedRoute);
  category!:CategoryResponse
  categoryId =-1


  constructor(private categoryService:CategoryService) {
  }

  ngOnInit(){

    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));
    this.getCategory(this.categoryId);

  }


  getCategory(id:number){
    this.categoryService.getCategoryById(id).subscribe({
      next: (response) => {
        this.category = response.data;
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  editCategory(id: number) {

  }

  deleteCategory(id: number) {

  }
}
