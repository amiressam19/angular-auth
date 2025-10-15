import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup , ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  register = new FormGroup(
    {
      email: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/)
      ]),
      name: new FormControl('', Validators.required),
      userName: new FormControl('', [
        Validators.required,
        Validators.pattern(/^[a-zA-Z0-9.\-_$@*!]{3,30}$/)
      ]),
      password: new FormControl('', [
        Validators.required,
        Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
      ]),
      confirmPassword: new FormControl('', Validators.required)
    },
    { validators: [Register.passwordMatchValidator] } 
  );
  
  static passwordMatchValidator(control:AbstractControl):ValidationErrors | null {
    const password = control.get("password")?.value;
    const confirm = control.get("confirmPassword")?.value;
    if(confirm !== password){
      return {passwordMissMatch:true};
    }
    return null;
  }

  // getters

  get email() {
  return this.register.get('email')!;
}
get name() {
  return this.register.get('name')!;
}
get userName() {
  return this.register.get('userName')!;
}
get password() {
  return this.register.get('password')!;
}
get confirmPassword() {
  return this.register.get('confirmPassword')!;
}



  registerSubmit(){
    if(this.register.invalid){
      console.log('form invalid');
      return
    }
    console.log(this.register.value);
    
    
  }

}
