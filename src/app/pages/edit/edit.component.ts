import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {CategoryService} from '../../core/services/category.service';
import {ActivatedRoute} from '@angular/router';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-edit',
  imports: [
    ReactiveFormsModule,
    NgIf
  ],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})
export class EditComponent {

  categoryId =-1
  categoryForm!:FormGroup
  route =inject(ActivatedRoute)
   errorMessage=""
  successMessage=""

  constructor(private fb:FormBuilder,private categoryService:CategoryService) {
  }

  ngOnInit(){
    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));
    this.categoryForm =this.fb.group({
      name:['',Validators.required],
      description:['',Validators.required]
    })

    this.categoryService.getCategoryById(this.categoryId).subscribe({
      next:(response)=>{
        const category = response.data
        this.categoryForm.patchValue({
          name:category.name,
          description:category.description
        })

      },
      error:(err)=>{
        this.errorMessage = 'Impossible de charger la catégorie';
      }
    })
  }

  onSubmit(){
    if(this.categoryForm.invalid)return

    this.categoryService.updateCategory(this.categoryId, this.categoryForm.value).subscribe({
      next:(response)=>{
        this.successMessage = 'Catégorie mise à jour avec succès';

      },
      error:(err)=>{
        this.errorMessage = 'Impossible de mettre à jour la catégorie';
      }

    })
  }



}
