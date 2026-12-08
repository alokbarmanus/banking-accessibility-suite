export interface PageConfig {
  name: string;
  url: string;
  description: string;
}

export const BANKING_PAGES: PageConfig[] = [
  {
    name: 'Login',
    url: 'https://parabank.parasoft.com/parabank/index.htm',
    description: 'Main login page — entry point for all banking users',
  },
  {
    name: 'Register',
    url: 'https://parabank.parasoft.com/parabank/register.htm',
    description: 'New customer registration — high-risk form for accessibility',
  },
  {
    name: 'About',
    url: 'https://parabank.parasoft.com/parabank/about.htm',
    description: 'About Us — static content and navigation',
  },
];