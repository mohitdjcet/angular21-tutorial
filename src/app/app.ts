import { Component, signal } from '@angular/core';
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name = signal('Mohit Kumar');

  submitForm(){
    alert(`User ${this.name()} saved successfully!`);
  }
}
