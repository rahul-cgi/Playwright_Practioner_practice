import {test,expect} from '@playwright/test';
import { loginPage } from '../pagesfor/loginPage';
import { Homepage } from '../pagesfor/Homepage';
import { Productspage } from '../pagesfor/Productspage';
import { cartpage } from '../pagesfor/cartpage';

test.skip('practice testing ', async ({page})=>{
    page.goto('https://www.automationexercise.com/');
    const lp= new loginPage(page);
    await lp.gotologin();
    await lp.logintoapplication("testuser1797311580728@example.com","Test@123");

    const hp = new Homepage(page);
    await hp.gotoproductspage();

    const prods = new Productspage(page);
    await prods.addToCart();

    const cp= new cartpage(page);
    await cp.clickonCheckout();

    const 

});