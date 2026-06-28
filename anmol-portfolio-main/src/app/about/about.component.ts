import { Component, Inject } from '@angular/core';
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { WorkInfoComponent } from '../work-info/work-info.component';
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  constructor(private dialog: MatDialog) {}

  openPopup(companyId: any): void {
    console.log(companyId);
    const dialogWidth = window.innerWidth > 768 ? '800px' : '90%';

    this.dialog.open(WorkInfoComponent, {
      width: '80%',
      maxWidth: '1200px',
      data: companyId,
    });
  }

  // Array of data
  aboutme: string = `I am a full stack developer with hands-on experience in building scalable web applications using React, Node.js, and MongoDB. I have worked on end-to-end development, including frontend interfaces, backend APIs, database structuring, and authentication systems. I enjoy understanding systems deeply, improving performance, and solving real-world problems with clean, maintainable solutions. I am continuously learning and aim to contribute effectively to impactful and production-ready software systems.`;

  work: Array<any> = [
    {
      id: 3,
      company: 'Cricketyatri (OPC) Private Limited',
      position: 'Full Stack Intern',
      time_period: 'Jan 2026 - Apr 2026',
      place: 'Remote',
      overview:
        'A technology company focused on sports and AI-driven digital solutions.',
      my_role: `Developed AI-powered chat applications using React.js and WebSocket for real-time communication. Integrated REST APIs and RAG-based AI services for context-aware chat and document retrieval. Built responsive customer support dashboards with authentication, live chat, and ticket management. Collaborated with backend and AI teams to deliver scalable frontend features and optimize user experience.`,
      impact:
        'This internship expanded my skills in building real-time AI-powered applications, integrating RAG-based services, and developing full-featured customer support systems. I gained valuable experience with WebSocket communication, REST API integration, and cross-functional collaboration with backend and AI teams to deliver production-ready frontend solutions.',
      projects: [
        {
          name: 'AI Chat & Support Dashboard',
          link: '#',
          image: 'assets/img/portfolio.webp',
        },
      ],
      tech: [
        {
          name: 'React',
          link: 'https://react.dev/',
          image: 'assets/img/reactjs.svg',
        },
        {
          name: 'JavaScript',
          link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
          image: 'assets/img/js.svg',
        },
        {
          name: 'Tailwind CSS',
          link: 'https://tailwindcss.com/',
          image: 'assets/img/tailwindcss.svg',
        },
        {
          name: 'Git',
          link: 'https://git-scm.com/',
          image: 'assets/img/git.svg',
        },
        {
          name: 'Postman',
          link: 'https://www.postman.com/',
          image: 'assets/img/postman.svg',
        },
      ],
    },
    {
      id: 1,
      company: 'ApexPlanet Software Pvt. Ltd',
      position: 'Full Stack Intern',
      time_period: 'May 2025 - Jul 2025',
      place: 'Remote',
      overview:
        'A technology-driven company specializing in software development and innovative tech solutions.',
      my_role: `Built and shipped 10+ full-stack features using React and Node.js, improving delivery speed by 20%. Developed secure REST APIs with JWT authentication, reducing unauthorized access attempts by 40%. Optimized backend query performance, cutting API response latency from 320ms to 260ms (18% improvement). Participated in 12+ sprint ceremonies and 20+ peer code reviews, ensuring 98% merge success rate.`,
      impact:
        'This internship strengthened my expertise in building scalable web applications, optimizing API performance, and working in an agile development environment. I gained hands-on experience in full-stack development, authentication systems, and real-world deployment workflows. Working on production features deepened my understanding of software engineering best practices, improving both my problem-solving and collaboration skills.',
      projects: [
        {
          name: 'Full Stack Features',
          link: '#',
          image: 'assets/img/portfolio.webp',
        },
      ],
      tech: [
        {
          name: 'React',
          link: 'https://react.dev/',
          image: 'assets/img/reactjs.svg',
        },
        {
          name: 'Node.js',
          link: 'https://nodejs.org/',
          image: 'assets/img/nodejs.svg',
        },
        {
          name: 'Express.js',
          link: 'https://expressjs.com/',
          image: 'assets/img/expressjs.svg',
        },
        {
          name: 'MongoDB',
          link: 'https://www.mongodb.com/',
          image: 'assets/img/mongodb.svg',
        },
        {
          name: 'Git',
          link: 'https://git-scm.com/',
          image: 'assets/img/git.svg',
        },
        {
          name: 'GitHub',
          link: 'https://github.com/',
          image: 'assets/img/github.svg',
        },
        {
          name: 'Postman',
          link: 'https://www.postman.com/',
          image: 'assets/img/postman.svg',
        },
      ],
    },
    {
      id: 2,
      company: 'Octa Net',
      position: 'Web Development Intern',
      time_period: 'May 2024 - Jul 2024',
      place: 'Remote',
      overview:
        'A technology company focused on web development and digital solutions.',
      my_role: `Developed 2 full-stack web applications, improving UI responsiveness by 35% through optimized DOM updates. Designed and integrated 6+ RESTful API endpoints, reducing client-side load time by 25%. Collaborated in a 4-member agile team and contributed to 15+ code review cycles, increasing code quality consistency by 30%.`,
      impact:
        'This internship provided me with foundational experience in full-stack web development, API design, and collaborative software development. I learned to work effectively in a team environment, participate in code reviews, and deliver production-ready applications. The experience helped me understand the importance of code quality and performance optimization in web applications.',
      projects: [
        {
          name: 'Web Applications',
          link: '#',
          image: 'assets/img/portfolio.webp',
        },
      ],
      tech: [
        {
          name: 'JavaScript',
          link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
          image: 'assets/img/js.svg',
        },
        {
          name: 'Node.js',
          link: 'https://nodejs.org/',
          image: 'assets/img/nodejs.svg',
        },
        {
          name: 'Express.js',
          link: 'https://expressjs.com/',
          image: 'assets/img/expressjs.svg',
        },
        {
          name: 'Git',
          link: 'https://git-scm.com/',
          image: 'assets/img/git.svg',
        },
        {
          name: 'GitHub',
          link: 'https://github.com/',
          image: 'assets/img/github.svg',
        },
      ],
    },
  ];

  education: Array<any> = [
    {
      studied_at:
        'The Indian Institute of Information Technology Senapati, Manipur',
      qualified: 'B.Tech in Computer Science and Engineering',
      time_period: 'Nov 2022 - May 2026',
      place: 'Senapati, Manipur, India',
    },
  ];
}
