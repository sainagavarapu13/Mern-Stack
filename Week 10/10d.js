const url = require('url');

const address = 'https://www.example.com/products?category=books&price=low';

const sai = url.parse(address , true);

console.log('Host: ',sai.url);
console.log ('Pathname: ', sai.pathname);
console.log('Query parameters: ',sai.query);

const ur = require('url');

const addres = 'https://www.google.com/sreach?q=sai+sravya+nagavarapu';

const sais = ur.parse(addres , true);

console.log('Host: ',sais.url);
console.log ('Pathname: ', sais.pathname);
console.log('Query parameters: ',sais.query);