import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {AuthService} from '../../core/services/auth.service';
import {NgIf} from '@angular/common';
import {Router} from '@angular/router';






@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    NgIf,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm!:FormGroup
  submited=false
  errorMessage =""
  successMessage=""
  router=inject(Router)

  constructor(private authService:AuthService,private fb:FormBuilder) {
  }

  ngOnInit(){
    console.log('Router injected:', this.router);
    this.loginForm =this.fb.group({
      email:['',Validators.required],
      password:['',Validators.required]
    })
  }

  onSubmit(){
    this.successMessage=""
    this.submited = true
    if(this.loginForm.invalid)return;
    const formData = this.loginForm.value
    this.authService.login(formData).subscribe({
      next:(response)=>{
        this.successMessage="User login success"
        this.submited=true
        localStorage.setItem('user',JSON.stringify(response))
        this.router.navigate(['/home'])

      },
      error:(err)=>{
        this.errorMessage =err.error.error || "Une erreur est survenue "
      }
    })
  }

}

