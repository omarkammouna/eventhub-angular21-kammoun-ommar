# EventHub

A small Angular application to browse the events of a student association, filter them, read their details and choose favorites. The data is written in the code: there is no API and no database.

![Event list](docs/list.png)

![Event details](docs/details.png)

## Versions

Angular 21.2, TypeScript 5.9, Node.js 24

## Install and run

```bash
npm install
npm start
```

Open <http://localhost:4200>. To run the tests: `npm test`.

## Components

- **Header**: shows the application title and the menu. The active page is underlined.
- **EventList**: shows the event cards and the category filter. It updates the favorites and their number.
- **EventCard**: receives an event with `input()` and shows it. It tells EventList about a click on the favorites button with `output()`.
- **EventDetails**: reads the id in the URL and shows the event, or a message if it does not exist.
- **NotFound**: shown when the URL is unknown.
- **About**: presents the application. It is lazy loaded.

The events and the favorites signal are in `src/app/events.ts`.

## Features

- List of events with a message when it is empty (choose "Meetup" to see it)
- Filter by category
- Add and remove favorites, with a counter
- Details page for each event
- Page not found
- Works on desktop and mobile

Favorites are reset when the page is reloaded.
