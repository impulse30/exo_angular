import { Component } from '@angular/core';
import {CategoryResponse} from '../../core/model/category';
import {CategoryService} from '../../core/services/category.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {NgForOf} from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    NgForOf,
    RouterLink
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  categories:CategoryResponse[]=[]
  categoryForm!:FormGroup
  sucessMessage=""
  errorMessage=""
  submitted=false

  constructor(private categoryService:CategoryService,private fb:FormBuilder) {
  }
  ngOnInit(){
    this.categoryForm = this.fb.group({
      name:['',Validators.required],
      description:['',Validators.required]
    })
    this.allCategories()
  }


  allCategories(){
    this.categoryService.getCategories().subscribe({
      next:(response)=>{
        this.categories=response.data
        console.log(this.categories)
      },
      error:(err)=>{
        this.errorMessage=err.error.error || "Une erreur est survenue"
      }
    })
  }





  delete(id: number) {
    this.categoryService.deleteCategory(id).subscribe({
      next:(response)=>{
        alert(response.message)
        location.reload()
      },
      error:(err)=>{
        this.errorMessage=err.error.error || "Une erreur est survenue"
        alert(this.errorMessage)
      }
    })

  }
}
