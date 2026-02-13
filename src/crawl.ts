import { JSDOM } from 'jsdom'

function getH1FromHTML(html: string): string;

export function normalizeURL(URL) {
  const url = require('node:url');
  const myURL =
    url.parse(URL);
  
  const hostname = myURL.hostname;
  const path = myURL.path;
  
  let newPath;
  
  if (path.at(-1) == '/') {
    newPath = path.slice(0, -1);
  }  
  else {
    newPath = path;
  }
  
  return hostname + newPath;
}
