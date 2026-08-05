import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { inject } from '@angular/core';
import { EmailService } from '../../api/services/email/email.services';
import { EmailServiceParams } from '../../api/services/email/email.services';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {

  emailService = inject(EmailService);

  loginForm = new FormGroup({
    name : new FormControl<string>("", Validators.required),
    email : new FormControl<string>("", [Validators.required, Validators.email]),
    description : new FormControl<string>("", Validators.required)
  });

  onSubmit( event : Event ) {

    event.preventDefault();

    const credentials = this.loginForm; 
    console.log("Logging in with: ", credentials);

    this.emailService.sendEmail({
      name : credentials.value.name,
      email : credentials.value.email,
      description : credentials.value.description
    } as EmailServiceParams); ;
  
  }
}
