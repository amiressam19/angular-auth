import {Component} from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  isSubmation:boolean = false
  login = {email:"",password:""}
  submitLoginForm(form:NgForm){
    this.isSubmation = true;
    console.log(form);
     console.log(form.value);
     console.log(form.valid);
      console.log(form.invalid);
    
  }
}
