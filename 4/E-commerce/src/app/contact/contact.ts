import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  name: string = '';
  email: string = '';
  service: string = '';
  submitted: boolean = false;

  onSubmit() {
    this.submitted = true;
    this.name = '';
    this.email = '';
    this.service = '';
  }
}
