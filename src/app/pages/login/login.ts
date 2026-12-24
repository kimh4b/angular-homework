import { Component, inject} from '@angular/core';
import { ReactiveFormsModule, NonNullableFormBuilder} from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

 private fb = inject(NonNullableFormBuilder);
private authService = inject(Auth);
private router = inject(Router);

 userForm = this.fb.group({
  username: '',
  email: '',
  password: '',
 })

  submitForm() {

  this.authService.login();
   console.log('Logged in:', this.authService.isLoggedIn());
  console.log('Admin:', this.authService.isAdmin());

   this.userForm.reset();

   if(this.authService.isAdmin()){
    this.router.navigate(['/admin']);
   }else{
    this.router.navigate(['/']);
   }
}

  ngOnInit(){
    //get individual value
    this.userForm.value.username
    this.userForm.get('email')?.value
    //get all value
    this.userForm.value
    //reset value
    this.userForm.reset();
  }
}
