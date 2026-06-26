import { Routes } from '@angular/router';
import { Carousel } from './carousel/carousel';
import { Contact } from './contact/contact';
import { About } from './about/about';

export const routes: Routes = [
    {
        path:'',component:Carousel
    },
    {
        path:'about',component:About
    },
    {
        path:'contact',component:Contact
    }
];
