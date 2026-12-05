# African Seventh Day Adventist Church website

A responsive public website for A.S.D.A. The supplied church logo and its navy, green and white colours are used throughout. The site includes Home, About, Beliefs, Leadership, Plan Your Visit, Sermons, Events, Ministries, News, Giving, Prayer, Contact and Privacy pages.

## Run locally

Requires Node.js. In PowerShell, from this directory:

```powershell
npm.cmd run dev
```

Open http://localhost:4173/. The local content editor is at http://localhost:4173/admin.html. It saves edits only in your browser and has no secure sign-in, so it is for local development only.

To create the public files:

```powershell
npm.cmd run check
npm.cmd run build
```

Host the generated `dist/` directory on a static web server. The build excludes the local editor.

## Content and outstanding details

The shared group was checked, but its public About section did not list a worship address, time or direct contact details. No link to the group is displayed on the site. News items link to the original published reports by The Herald. The leadership page attributes its names to a March 2026 report rather than claiming current appointments. The supplied photographs in `assets/` appear across the home, About, Leadership, Visit, Sermons, Events, Ministries, News and Prayer pages. Captions describe what is visible without assigning names or dates to the photographed people. The full supplied logo remains visible, including its name and Revelation reference. The earlier illustrative `assets/welcome.jpg` is retained in the workspace but is no longer used in the public build.

Current worship time, meeting address, public email or phone, approved giving instructions and a private prayer contact still need confirmation. The website displays no invented values for them. It does not accept contact or prayer submissions or process payments. Sermon and event pages provide Bible readings and past gathering highlights until verified current items are published. The privacy page describes the current static site and should be reviewed before public launch.

The local editor stores content in browser `localStorage`; changes do not automatically update a published build. To publish changed content without a backend, update the defaults in `data.js` and rebuild. A secure content management system, server-side permissions and private data storage are required before publishing an online admin interface.

The separate Expo mobile app in `mobile/` remains a demonstration with local data. It is not part of the public website build.
