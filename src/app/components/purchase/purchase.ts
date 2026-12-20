import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatStepper, MatStepperModule} from '@angular/material/stepper';
import {MatButtonModule} from '@angular/material/button';

interface Order {
  name : string | null;
  email : string | null;
}

@Component({
  selector: 'app-purchase',
  standalone: true,
  imports: [
    MatButtonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './purchase.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Purchase {
 
  private _formBuilder = inject(FormBuilder);

  firstFormGroup = this._formBuilder.group({
    firstCtrl : ['', Validators.required]
  });
  secondFormGroup = this._formBuilder.group({
    secondCtrl : ['', Validators.required]
  });

  isLinear = signal(false);

  submitOrder = signal<Order | null>(null); 

  submit( stepper : MatStepper ) {

    this.submitOrder.set({
      name : this.firstFormGroup.getRawValue().firstCtrl,
      email : this.secondFormGroup.getRawValue().secondCtrl
    });

    const data = this.submitOrder();

    stepper.reset();
    
    console.log('Form Data:', data);

  }

}