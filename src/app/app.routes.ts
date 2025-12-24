import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Service } from './pages/service/service';
import { Cloudservices } from './pages/cloudservices/cloudservices';
import { Cybersecurity } from './pages/cybersecurity/cybersecurity';
import { Dataengineering } from './pages/dataengineering/dataengineering';
import { Devops } from './pages/devops/devops';
import { Consultency } from './pages/consultency/consultency';
import { Gis } from './pages/gis/gis';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'about',component:About},
    {path:'contact',component:Contact},
    {path:'service',component:Service},
    {path:'cloudservices',component:Cloudservices},
    {path:'cybersecurity',component:Cybersecurity},
    {path:'dataengineering',component:Dataengineering},
    {path:'devops',component:Devops},
    {path:'gis',component:Gis},
    {path:'consultency',component:Consultency},

    
];
