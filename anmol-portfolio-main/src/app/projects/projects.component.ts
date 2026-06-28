import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css',
})
export class ProjectsComponent {
  projects: Array<any> = [
    {
      name: 'Jobmitra | AI-Powered Job Portal',
      description:
        'Built an AI-powered job portal supporting 500+ candidate searches and applications with real-time filtering. Integrated OpenAI API to auto-generate job descriptions, reducing recruiter editing time by 60%. Implemented JWT-based authentication with role access control, securing 100% of protected routes. Designed dashboards enabling employers to track 200+ candidate profiles in an ATS-like workflow.',
      image: 'assets/img/jobmitra.png',
      github: 'https://github.com/Yash-kumar-29/Job-Mitra',
      view: false,
      status: false,
      date: 'Aug 2025 - Oct 2025',
      demo: false,
      personal: true,
      tech: [
        {
          name: 'React',
          image: 'assets/img/reactjs.svg',
        },
        {
          name: 'Node.js',
          image: 'assets/img/nodejs.svg',
        },
        {
          name: 'Express',
          image: 'assets/img/expressjs.svg',
        },
        {
          name: 'MongoDB',
          image: 'assets/img/mongodb.svg',
        },
        {
          name: 'Redux',
          image: 'assets/img/redux.svg',
        },
        {
          name: 'Tailwind',
          image: 'assets/img/tailwindcss.svg',
        },
        {
          name: 'Vercel',
          image: 'assets/img/vercel-icon-dark.svg',
        },
        {
          name: 'AWS',
          image: 'assets/img/aws.svg',
        },
      ],
    },
    {
      name: 'CarBuzz | Car Rental Website',
      description:
        'Developed a car rental platform handling 300+ vehicle availability checks daily with real-time updates. Built advanced search and filtering logic, reducing user search time by 40%. Integrated Razorpay for secure transactions, enabling 100% digital payments for test users. Implemented Google Maps API features for location-based bookings, improving booking accuracy by 35%.',
      image: 'assets/img/carbuzz.png',
      github: 'https://github.com/Yash-kumar-29/Carbuzz',
      view: false,
      status: false,
      date: 'May 2025 - Jul 2025',
      demo: false,
      personal: true,
      tech: [
        {
          name: 'Node.js',
          image: 'assets/img/nodejs.svg',
        },
        {
          name: 'Express',
          image: 'assets/img/expressjs.svg',
        },
        {
          name: 'MongoDB',
          image: 'assets/img/mongodb.svg',
        },
        {
          name: 'Tailwind',
          image: 'assets/img/tailwindcss.svg',
        },
      ],
    },
  ];
}
