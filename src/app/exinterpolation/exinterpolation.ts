import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exinterpolation',
  imports: [CommonModule],
  templateUrl: './exinterpolation.html',
  styleUrl: './exinterpolation.css',
})

export class Exinterpolation {
  name='aswathykprakash'
  a=10.5
  b=20.5
  sum=this.a + this.b

  person={
    name:'aswathy',
    email:'aswathy@gmail.com',
    clg:'abcd'
  }

  cards=[{
    name:'aswathy',
    image:'https://th.bing.com/th/id/OIP.MeDKnJJ6su8RLpH2G8LbXwHaE7?w=261&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    email:'aswathy@gmail.com',
  },
  {
    name:'abc',
    image:'https://th.bing.com/th/id/OIP.MeDKnJJ6su8RLpH2G8LbXwHaE7?w=261&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    email:'abc@gmail.com',
  },
  {
    name:'aa',
    image:'https://th.bing.com/th/id/OIP.MeDKnJJ6su8RLpH2G8LbXwHaE7?w=261&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    email:'aa@gmail.com',
  }
]

}
