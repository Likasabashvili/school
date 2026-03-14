import { Component } from '@angular/core';

@Component({
  selector: 'app-students',
  imports: [],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  students = [
    { name: 'Nika', age: 20 },
    { name: 'Lika', age: 19 },
    { name: 'Giorgi', age: 21 },
  ];
}
