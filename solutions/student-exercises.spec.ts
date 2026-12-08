import {test,expect,openShop,addToCart,openCart,checkout,card} from '../helpers/shop';

test('EX01 - Required checkout fields block an invalid order',async({page})=>{
  await checkout(page);
  await page.getByRole('button',{name:'Place demo order',exact:true}).click();
  await expect(page.getByRole('alert')).toContainText('First name is required.');
  await expect(page.getByRole('alert')).toContainText('Last name is required.');
  await expect(page.getByRole('alert')).toContainText('Enter a five-digit postal code.');
  await expect(page.getByRole('alert')).toContainText('Address is required.');
  await expect(page).toHaveURL(/#\/checkout$/);
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});

test('EX02 - Multiple products have the correct cart total',async({page})=>{
  await openShop(page);await addToCart(page,'Wireless headphones');await addToCart(page,'Compact keyboard');await addToCart(page,'Ceramic mug');
  await openCart(page,3);
  await expect(page.getByTestId('cart-item')).toHaveCount(3);
  await expect(page.getByTestId('cart-total')).toHaveText('457.00 MAD');
});

test('EX03 - Descending sort orders prices numerically',async({page})=>{
  await openShop(page);await page.getByLabel('Sort products',{exact:true}).selectOption('price-desc');
  const prices=await page.getByTestId('product-price').evaluateAll(elements=>elements.map(e=>Number(e.getAttribute('data-price'))));
  expect(prices).toEqual([...prices].sort((a,b)=>b-a));
  expect(prices).toHaveLength(8);
});

test('EX04 - Cancelling checkout preserves the cart',async({page})=>{
  await checkout(page);await page.getByRole('button',{name:'Cancel checkout',exact:true}).click();
  await expect(page).toHaveURL(/#\/cart$/);
  await expect(page.getByTestId('cart-item')).toHaveCount(1);
  await expect(page.getByRole('heading',{name:'Wireless headphones',exact:true})).toBeVisible();
  await expect(page.getByTestId('cart-total')).toHaveText('249.00 MAD');
});

test('EX05 - Cart survives a browser refresh',async({page})=>{
  await openShop(page);await addToCart(page);await openCart(page);await page.reload();
  await expect(page.getByTestId('cart-item')).toHaveCount(1);
  await expect(page.getByTestId('cart-count')).toHaveText('1');
  await expect(page.getByTestId('cart-total')).toHaveText('249.00 MAD');
});

test('EX06 - Empty search recovers after clearing filters',async({page})=>{
  await openShop(page);
  await page.getByRole('searchbox',{name:'Search products',exact:true}).fill('no-such-product');
  await page.getByRole('button',{name:'Search',exact:true}).click();
  await expect(page.getByRole('heading',{name:'No products found',exact:true})).toBeVisible();
  await expect(page.getByTestId('product-card')).toHaveCount(0);
  await page.getByRole('button',{name:'Clear filters',exact:true}).click();
  await expect(card(page,'Wireless headphones')).toBeVisible();
  await expect(page.getByTestId('product-card')).toHaveCount(8);
});

// Additional instructor checks cover the happy checkout and stock boundary.
test('QA - A valid demo checkout clears the cart',async({page})=>{
  await checkout(page);
  await page.getByRole('textbox',{name:'First name',exact:true}).fill('Demo');
  await page.getByRole('textbox',{name:'Last name',exact:true}).fill('Student');
  await page.getByRole('textbox',{name:'Postal code',exact:true}).fill('20000');
  await page.getByRole('textbox',{name:'Address',exact:true}).fill('123 Workshop Street');
  await page.getByRole('button',{name:'Place demo order',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Your demo order is confirmed!',exact:true})).toBeVisible();
  await expect(page.getByTestId('cart-count')).toHaveText('0');
});

test('QA - Out of stock and quantity limits prevent over-ordering',async({page})=>{
  await openShop(page);
  await expect(page.getByRole('button',{name:'Add Portable speaker to cart',exact:true})).toBeDisabled();
  await addToCart(page,'Desk lamp');await openCart(page);
  const increase=page.getByRole('button',{name:'Increase Desk lamp quantity',exact:true});
  for(let n=1;n<6;n++)await increase.click();
  await expect(increase).toBeDisabled();
  await expect(page.getByLabel('Desk lamp quantity',{exact:true})).toHaveText('6');
  await expect(page.getByTestId('cart-total')).toHaveText('774.00 MAD');
});
