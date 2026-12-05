/**
 * What the legal notice states about the publisher. A field left `undefined` is not shown: fill them in (address, registration number,
 * host) before the site goes live, as the law that applies to the publisher requires.
 */
export const publisher: { name: string; owner: string; email: string; address?: string; registration?: string; vat?: string; host?: { name: string; address?: string; website?: string } } = {
  name: "Zenoova",
  owner: "Kellis Le Louer",
  email: "kellis@zenoova.com",
  host: { name: "GitHub, Inc.", address: "88 Colin P. Kelly Jr. St., San Francisco, CA 94107, United States", website: "https://pages.github.com" },
};
