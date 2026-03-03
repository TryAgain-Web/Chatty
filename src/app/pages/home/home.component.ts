import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

hero = '../assets/Images/hero.png';
about = '../assets/Images/about.png';
text = '../assets/Images/text.png';
community = '../assets/Images/community.png';
learn = '../assets/Images/learn.png';

  constructor() { }

  ngOnInit(): void {
  }

}
