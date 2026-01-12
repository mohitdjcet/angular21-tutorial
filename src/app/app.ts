import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDivider } from '@angular/material/divider';
import { MatFormField } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
@Component({
  selector: 'app-root',
  imports: [MatButtonModule,MatFormField,MatInputModule,MatDivider],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

}
