import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

// inside @Component

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {}
