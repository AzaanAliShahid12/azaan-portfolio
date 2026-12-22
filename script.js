const projects=[
 {icon:'🏋️',name:'Smart Gym Management System',badge:'Live · Full-Stack',desc:'Complete gym management platform with member profiles, QR check-in, face recognition, payments and role-based dashboards for admins, trainers and members.',tech:['React','TypeScript','Node.js','MongoDB','Socket.IO'],live:'https://internship-weconnect1.vercel.app',code:'https://github.com/AzaanAliShahid12/Internship'},
 {icon:'📅',name:'FitBook — Class Booking & Waitlist',badge:'Live · Full-Stack',desc:'Class booking system with guaranteed capacity control, FIFO waitlists and automatic promotion when a seat frees up, powered by PostgreSQL transactions.',tech:['React','TypeScript','Express','PostgreSQL','Prisma'],live:'https://fitbook-green.vercel.app',code:'https://github.com/AzaanAliShahid12/FitBook'},
 {icon:'💪',name:'ForgeFit Planner',badge:'Live · Demo Product',desc:'Personalized workout generator with member profiles, plan builder, 59-exercise library, nutrition targets and progressive-overload training loads.',tech:['React','TypeScript','Vite'],live:'https://personalized-workout-generator-beta.vercel.app',code:'https://github.com/AzaanAliShahid12/personalized-workout-generator'},
 {icon:'🏆',name:'FitPoints — Gamification & Leaderboards',badge:'Live · Demo Product',desc:'Gym gamification platform with points engine, leaderboards, challenges, badges, rewards store and analytics across eight connected views.',tech:['React','TypeScript','Vite'],live:'https://gym-gamification-leaderboard.vercel.app',code:'https://github.com/AzaanAliShahid12/gym-gamification-leaderboard'},
 {icon:'💳',name:'CollectPay — Automated Payment Collections',badge:'Live · Demo Product',desc:'Automated payment collection system with mandates, collection-run simulation, automatic retries, reports, CSV export and a full audit log.',tech:['React','TypeScript','Vite'],live:'https://automated-payment-collections.vercel.app',code:'https://github.com/AzaanAliShahid12/automated-payment-collections'},
 {icon:'🏠',name:'HomeScript — Home Automation Compiler',badge:'Compiler · C# Windows Forms',desc:'Mini compiler for a custom smart-home language: lexical, syntax and semantic analysis, parse tree, symbol table, Three Address Code, optimisation and virtual device simulation.',tech:['C#','Windows Forms','.NET','Compiler Design'],live:'',code:'https://github.com/AzaanAliShahid12'}
];
document.getElementById('projectGrid').innerHTML=projects.map(p=>`
<article class="card project">
  <div class="icon">${p.icon}</div><span class="badge">${p.badge}</span>
  <h3>${p.name}</h3><p>${p.desc}</p>
  <div class="tags">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div>
  <div class="links">${p.live?`<a href="${p.live}" target="_blank" rel="noopener">🌐 Live Website</a>`:''}<a class="code" href="${p.code}" target="_blank" rel="noopener">GitHub Code</a></div>
</article>`).join('');
