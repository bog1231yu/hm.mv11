# HM11 Project

Files:
- `doAll.js` - fetches users and runs analysis
- `phone.js` - CLI for contacts: add/delete/show
- `car.js` - CLI for cars: add/show
- `analyze.js` - analyzes `random.txt` and writes `result.json`
- `users.json`, `contacts.json`, `cars.json`, `result.json`, `random.txt`

Install:

1. Run `npm install` to install dependencies.

Usage examples:

- Fetch users: `node doAll.js users` (writes `users.json`)
- Analyze text: `node doAll.js analyze` (writes `result.json`)
- Phone add: `node phone.js add 555151515 nika`
- Phone delete: `node phone.js delete 555151515`
- Phone show: `node phone.js show`
- Add car: `node car.js Ferrari 2020 red`
- Show cars by year/color: `node car.js show 2020` or `node car.js show red`
