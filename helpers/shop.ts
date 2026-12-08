import { test as base, expect, type Page } from '@playwright/test';

// Every test blocks non-local HTTP traffic. This also guards against accidental CDN dependencies.
export const test=base.extend<{localOnly:void}>({
  localOnly:[async({context},use)=>{
    const external:string[]=[];
    await context.route('**/*',route=>{
      const url=new URL(route.request().url());
      if(['http:','https:'].includes(url.protocol)&&!['localhost','127.0.0.1','[::1]'].includes(url.hostname)){
        external.push(url.href);return route.abort();
      }
      return route.continue();
    });
    await use();
    expect(external,'The shop must never request external assets').toEqual([]);
  },{auto:true}],
});
export {expect};

export async function openShop(page:Page){
  await page.goto('/');
  await expect(page.getByTestId('product-card')).toHaveCount(8);
}
export function card(page:Page,name:string){
  return page.getByTestId('product-card').filter({has:page.getByRole('heading',{name,exact:true})});
}
export async function addToCart(page:Page,name='Wireless headphones'){
  await page.getByRole('button',{name:`Add ${name} to cart`,exact:true}).click();
}
export async function openCart(page:Page,count=1){
  await page.getByRole('link',{name:`Cart (${count})`,exact:true}).click();
  await expect(page).toHaveURL(/#\/cart$/);
}
export async function checkout(page:Page){
  await openShop(page);await addToCart(page);await openCart(page);
  await page.getByRole('button',{name:'Continue to checkout',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Checkout',exact:true})).toBeVisible();
}
