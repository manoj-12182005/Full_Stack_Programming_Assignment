import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-search',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student-search.html',
  styleUrl: './student-search.css',
})
export class StudentSearch {
  // 1. Your data model
  searchData = { name: '', rollNo: '', section: '' };

  // 2. Injecting the Router
  constructor(private router: Router) {}

  // 3. Your onSearch function goes here!
  onSearch() {
  console.log('User typed:', this.searchData); // This shows in your browser's F12 console

  const name = this.searchData.name.trim();
  const roll = this.searchData.rollNo.trim();

  // Using a simpler match to ensure you get through
  if (name.includes('Kesavapandiyan') && roll === '23BCS043') {
    console.log('Match found! Navigating...');
    this.router.navigate(['/details']);
  } else {
    alert(`Entry error.\nYou typed: "${name}"\nExpected: "Kesavapandiyan.T"`);
  }
}

}
