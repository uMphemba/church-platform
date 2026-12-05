// Public content defaults. The local editor remains a development tool until a secure CMS is connected.
export const defaults = {
  settings: { name: 'African Seventh Day Adventist Church', network: 'A.S.D.A.', location: '', email: '', phone: '', service: '', giving: '' },
  pages: [
    { id:'about', title:'About A.S.D.A.', summary:'Faith expressed through worship, compassion and practical service.', body:'African Seventh Day Adventist Church brings people together around faith in Jesus Christ, Scripture, Sabbath worship and service to others. Public reporting has highlighted youth development and community health outreach among the church’s activities.', status:'Published' },
    { id:'beliefs', title:'Our Beliefs', summary:'The everlasting gospel and the hope found in Jesus Christ.', body:'Our identity is shaped by the Bible and the message of Revelation 14:6. We affirm faith in Jesus Christ, the seventh-day Sabbath, prayer, service and the hope of His return.', status:'Published' },
    { id:'leadership', title:'Leadership', summary:'Serving the church and its communities.', body:'The Herald identified Pastor Nobert Chimunhu as church president and Pastor Webster Manyika as executive secretary in March 2026. Leadership appointments may change; use the linked report for its publication context.', status:'Published' },
    { id:'visit', title:'Plan Your Visit', summary:'You are welcome to worship and connect with us.', body:'Come as you are. Join us around Scripture, prayer and fellowship. Before travelling, confirm the current meeting place, worship time and accessibility details with a local church representative.', status:'Published' },
    { id:'giving', title:'Giving Information', summary:'Support the mission of faith and service.', body:'Please request current, approved giving information directly from a church representative. This website does not accept donations or publish bank details.', status:'Published' },
    { id:'privacy', title:'Privacy Policy', summary:'How this website handles information.', body:'This website does not collect prayer requests, contact messages or payment information. It does not use analytics or advertising cookies. The site loads fonts from Google Fonts, which may receive technical request data. Public content settings may be stored in your browser when the site is edited locally. Links to external articles are governed by those services’ own privacy policies.', status:'Published' }
  ],
  sermons: [],
  events: [],
  ministries: [
    { title:'Youth empowerment', description:'Learning, mentoring and practical opportunities for young people.' },
    { title:'Community wellbeing', description:'Faith and education working together to support healthier communities.' },
    { title:'Worship & prayer', description:'Gathering around Scripture, Sabbath worship and a shared life of faith.' }
  ],
  announcements: [
    { title:'Church joins community campaign against substance abuse', date:'2026-03-11', body:'The Herald reported on an A.S.D.A. partnership with schools and community leaders to raise awareness of drug and substance abuse.', source:'The Herald', url:'https://www.heraldonline.co.zw/church-govt-unite-in-bold-offensive-against-drug-abuse/' },
    { title:'Youth empowerment seminar in Gweru', date:'2025-12-24', body:'A youth seminar brought together faith, mentoring and practical skills, according to The Herald.', source:'The Herald', url:'https://www.heraldonline.co.zw/seminar-challenges-youths-to-rise-and-create-employment/' },
    { title:'Annual camp meeting in Gweru', date:'2024-08-19', body:'The Herald covered the church’s annual camp meeting and its focus on faith and practical service.', source:'The Herald', url:'https://www.heraldonline.co.zw/over-20-000-flock-to-african-seventh-day-adventist-churchs-annual-camp-meeting-in-gweru/' }
  ]
};
const key='church-platform-prototype-v1';
export function getData(){
  try {
    const saved=JSON.parse(localStorage.getItem(key));
    if(!saved)return structuredClone(defaults);
    const result={...structuredClone(defaults),...saved,settings:{...defaults.settings,...saved.settings}};
    const savedPages=Array.isArray(saved.pages)?saved.pages:[];
    result.pages=defaults.pages.map(page=>({...page,...savedPages.find(item=>item.id===page.id)}));
    const savedEvents=Array.isArray(saved.events)?saved.events:[];
    result.events=[...defaults.events.map(event=>({...event,...savedEvents.find(item=>item.id===event.id)})),...savedEvents.filter(item=>!defaults.events.some(event=>event.id===item.id))];
    const brandKey='church-platform-asda-logo-name-v2';
    if(!localStorage.getItem(brandKey)){
      result.settings.name=defaults.settings.name;
      if(!result.settings.network||result.settings.network==='[Denomination or network]')result.settings.network=defaults.settings.network;
      if(!result.settings.service||result.settings.service==='[Service day and time]')result.settings.service=defaults.settings.service;
      const oldBodies={about:['[Add the church story, mission and community information here.]','African Seventh Day Church of Africa is building a space for worship, Bible study and service. [Add the church’s approved history, mission and local story here.]'],beliefs:['[Add the church’s approved statement of faith here.]'],visit:['[Add arrival, accessibility, children’s ministry and service details here.]']};
      for(const page of result.pages){
        if(oldBodies[page.id]?.includes(page.body)){
          const updated=defaults.pages.find(item=>item.id===page.id);
          if(updated)Object.assign(page,updated,{status:page.status});
        }
      }
      for(const event of result.events){
        if(event.id==='sample-event-1'&&event.date==='2026-11-07')event.date='2027-01-16';
        if(event.id==='sample-event-2'&&event.date==='2026-11-14')event.date='2027-01-23';
      }
      localStorage.setItem(key,JSON.stringify(result));
      localStorage.setItem(brandKey,'1');
    }
    const publicKey='church-platform-public-content-v3';
    if(!localStorage.getItem(publicKey)){
      for(const field of ['location','email','phone','service','giving']){
        if(/^\[.*\]$/.test(result.settings[field]||''))result.settings[field]='';
      }
      const oldPageFragments={about:'[Add the church’s approved history',beliefs:'[Add the church’s approved statement',leadership:'[Add verified leadership',visit:'[Add confirmed arrival',giving:'[Add approved giving methods',privacy:'[Replace with a reviewed privacy policy'};
      for(const page of result.pages){
        if(page.body?.includes(oldPageFragments[page.id])){
          const updated=defaults.pages.find(item=>item.id===page.id);
          if(updated)Object.assign(page,updated,{status:page.status});
        }
      }
      result.sermons=(result.sermons||[]).filter(item=>!(item.id?.startsWith('sample-sermon-')&&item.description?.startsWith('Sample sermon content')));
      result.events=(result.events||[]).filter(item=>!(item.id?.startsWith('sample-event-')&&item.description?.startsWith('Sample event.')));
      if((result.ministries||[]).every(item=>item.description?.startsWith('[Describe the approved')))result.ministries=defaults.ministries;
      result.announcements=[...defaults.announcements,...(result.announcements||[]).filter(item=>!item.body?.startsWith('Sample announcement.')&&!defaults.announcements.some(news=>news.url===item.url))];
      localStorage.setItem(key,JSON.stringify(result));
      localStorage.setItem(publicKey,'1');
    }
    const privacyKey='church-platform-privacy-copy-v4';
    if(!localStorage.getItem(privacyKey)){
      const privacy=result.pages.find(page=>page.id==='privacy');
      if(privacy?.body.includes('Links to Facebook and external articles'))privacy.body=defaults.pages.find(page=>page.id==='privacy').body;
      localStorage.setItem(key,JSON.stringify(result));
      localStorage.setItem(privacyKey,'1');
    }
    const fontNoticeKey='church-platform-font-notice-v5';
    if(!localStorage.getItem(fontNoticeKey)){
      const privacy=result.pages.find(page=>page.id==='privacy');
      const oldPrivacy='This website does not collect prayer requests, contact messages or payment information. It does not use analytics or advertising cookies. Public content settings may be stored in your browser when the site is edited locally. Links to external articles are governed by those services’ own privacy policies.';
      if(privacy?.body===oldPrivacy)privacy.body=defaults.pages.find(page=>page.id==='privacy').body;
      localStorage.setItem(key,JSON.stringify(result));
      localStorage.setItem(fontNoticeKey,'1');
    }
    const visitCopyKey='church-platform-visit-copy-v6';
    if(!localStorage.getItem(visitCopyKey)){
      const visit=result.pages.find(page=>page.id==='visit');
      if(visit?.body==='Join us in faith, fellowship and service. For the current meeting place, worship time and local congregation details, use the church community link below.')visit.body=defaults.pages.find(page=>page.id==='visit').body;
      localStorage.setItem(key,JSON.stringify(result));
      localStorage.setItem(visitCopyKey,'1');
    }
    return result;
  } catch { return structuredClone(defaults); }
}
export function saveData(data){ localStorage.setItem(key,JSON.stringify(data)); window.dispatchEvent(new Event('content-update')); }
export function escapeHtml(value=''){ return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
export function readableDate(value){ return new Intl.DateTimeFormat('en-ZA',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(value+'T12:00:00Z')); }
