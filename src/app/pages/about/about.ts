import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  cards=[{
    name:'Our ability to coordinate globally distributed software engineering resources through robust operational processes and consistent project management methods enable us to rapidly mobilize resources wherever and whenever required.',
    image:'https://th.bing.com/th/id/OIP.MeDKnJJ6su8RLpH2G8LbXwHaE7?w=261&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    head:'PEOPLE',
  },
  {
    name:'NeST GDCs offer competitive and strategic solutions through a mix of global, regional, local and onsite expertise to help businesses and organizations successfully compete in today’s economic environment.',
    image:'https://th.bing.com/th/id/OIP.MeDKnJJ6su8RLpH2G8LbXwHaE7?w=261&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7',
    head:'BUSINESS TRANSFORMATION',
  },
  {
    name:'We diligently follow the governance framework, standardized processes, methods and tools for process and delivery excellence.',
    image:'https://tse4.mm.bing.net/th/id/OIP.w20xyiI_O9DczH2CUPDDfAHaE8?pid=ImgDet&w=474&h=316&rs=1&o=7&rm=3',
    head:'DELIVERY EXCELLENCE',
  }
]

}
