## How to Run

### Install dependencies
npm install
npx playwright install chromium

### Run all tests
npm test

### Run one page at a time
npm run test:login
npm run test:register
npm run test:about

### Run keyboard navigation tests
npm run test:keyboard

### Run full WCAG scan only
npm run test:scan

### View HTML report
npm run report