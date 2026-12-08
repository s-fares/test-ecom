# Jumia Local — Student Test Cases

Implement four happy-path tests and two sad-path tests for the local Jumia shop.
Each test must prepare its own state and run independently.

| ID | Type | Scenario | Steps | Expected result |
| --- | --- | --- | --- | --- |
| TC01 | Happy | Search for a product | Search for `keyboard`. | Only **Compact keyboard** appears, priced at **149.00 MAD**. |
| TC02 | Happy | Sort products by price | Select **Price: low to high**. | All eight products remain visible, ordered numerically from **59.00 MAD** to **299.00 MAD**. |
| TC03 | Happy | Manage the cart | Add **Wireless headphones** and **Compact keyboard**. Open the cart, then remove the keyboard. | Initially: two cart items, badge **2**, total **398.00 MAD**. After removal: headphones remain, badge **1**, total **249.00 MAD**. |
| TC04 | Happy | Complete a demo purchase | Add headphones, open checkout, and enter fictional delivery details with a valid five-digit postal code. Click **Place demo order**. | The confirmation page appears, the order total is **249.00 MAD**, and the cart badge becomes **0**. |
| TC05 | Sad | Submit incomplete checkout | Add a product, open checkout, leave all delivery fields blank, and submit. | Validation messages appear for the required fields. Checkout stays open, the cart remains intact, and no confirmation appears. |
| TC06 | Sad | Attempt to buy an unavailable product | Find **Portable speaker** and inspect its purchase control. | It displays **Out of stock**, its add button is disabled, and the cart remains empty. |

## Submission requirements

For each test, provide:

- Preconditions.
- Test steps.
- Expected results.
- A Playwright test with meaningful assertions.

Use fictional customer details. Avoid fixed delays, and do not rely on another
test to prepare the cart or browser state.

Helpful locators:

```ts
page.getByRole('searchbox', { name: 'Search products', exact: true })
page.getByLabel('Sort products', { exact: true })
page.getByTestId('product-card')
page.getByTestId('cart-item')
page.getByTestId('cart-total')
page.getByRole('button', { name: 'Place demo order', exact: true })
```