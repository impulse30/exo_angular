import {Component, inject} from '@angular/core';
import {AuthService} from '../../core/services/auth.service';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import {AuthRegister} from '../../core/model/auth/auth';
import {NgIf} from '@angular/common';


@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    NgIf,

  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registerForm!:FormGroup
  errorMessage=""
  successMessage =""
  submited=false

  constructor(private authService:AuthService,private fb:FormBuilder) {
  }

  ngOnInit(){
    this.registerForm =this.fb.group({
      name:['',Validators.required],
      email:['',Validators.required],
      password:['',Validators.required],
      password_confirmation:['',Validators.required]
    })

  }

  passwordMatchValidator(form:AbstractControl):ValidationErrors|null{
    const password = form.get('password')?.value;
    const confirmPassword =form.get('password_confirmation')?.value;
    return password === confirmPassword ? null : {passwordNotMatch:true};
  }

  onSubmit():void{
    this.submited=true;
    this.errorMessage=''
    this.successMessage=''
    if(this.registerForm.invalid)return;
    const formData:AuthRegister = this.registerForm.value;

    this.authService.register(formData).subscribe({
      next:(response)=>{
        this.successMessage='Registration successful';

        localStorage.setItem('userSession',JSON.stringify(response));
        this.registerForm.reset();
        this.submited=true;
        setTimeout(() => {
          this.successMessage = ''
        }, 3000);
      },
      error:(err)=>{
        console.log('Erreur complète:', err);
        console.log('err.error:', err.error);
        this.errorMessage = err.message || 'Une erreur est survenue';
      }
    })
  }







}
