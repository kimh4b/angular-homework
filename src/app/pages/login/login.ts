import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {


  userForm = new FormGroup({
    username: new FormControl(''),
    email: new FormControl(''),
    password: new FormControl(''),
  })

  submitForm() {
  console.log(this.userForm.value);
   this.userForm.reset();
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
