import { Routes } from '@angular/router';
import { StudentSearch } from './components/student-search/student-search';
import { AttendanceDetails } from './components/attendance-details/attendance-details';

export const routes: Routes = [
  { path: '', component: StudentSearch },
  { path: 'details', component: AttendanceDetails },
  { path: '**', redirectTo: '' }
];
