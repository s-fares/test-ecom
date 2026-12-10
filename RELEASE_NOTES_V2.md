# Jumia Local — Release 2

Use these requirements to review your existing tests in WORKSHOP_TEST_CASES.md.
Keep the original scenarios as your baseline. Update locators and expectations
when an intended requirement changes, and report behavior that violates these
requirements as a defect.

## Eight intended changes

1. **Search controls:** the search field is now labelled **Find products** and
   the submit button is **Find**. Search should still ignore letter case and
   surrounding spaces.
2. **Sorting controls:** the selector is now labelled **Order products**. Its
   price options are **Price ascending** and **Price descending**. Both should
   compare prices numerically.
3. **Catalogue update:** there are now **10 products**. Compact keyboard costs
   **159.00 MAD**. New products are Reusable water bottle (**39.00 MAD**) and
   Office monitor (**1099.00 MAD**). The complete price range is now 39–1099 MAD.
4. **Delivery fees:** delivery costs **20.00 MAD** when the item subtotal is below
   **500.00 MAD**. Delivery is free from **500.00 MAD**, measured before discounts.
   An empty basket has no delivery charge. The subtotal, delivery and total are
   shown separately.
5. **Promotion code:** enter **WORKSHOP10** in the basket's Promo code field and
   click **Apply code** for 10% off the item subtotal. Trim spaces and ignore
   code case. Round the discount to two decimal places. Delivery is excluded
   from the discount. The code can be removed and stays applied during checkout.
6. **Phone number:** delivery details now require a **Phone number** containing
   exactly 10 digits. First name, last name, a five-digit postal code and address
   remain required. Invalid delivery details must never reach order review or
   confirmation.
7. **Availability filter:** **In stock only** hides unavailable products. With
   no other filters, it shows **9 products**. Turning it off restores all 10.
   Portable speaker remains out of stock and cannot be added.
8. **Order review:** checkout now has two steps. Complete delivery details and
   click **Review order**, inspect the contact details and pricing, then click
   **Confirm demo order**. **Edit delivery details** returns to the filled form.
   Successful confirmation still empties the basket.

## Useful new expectations

- Headphones + keyboard: item subtotal 408.00 MAD, delivery 20.00 MAD, total
  **428.00 MAD** without a promotion.
- After removing the keyboard: item subtotal 249.00 MAD, delivery 20.00 MAD,
  total **269.00 MAD** and basket badge **1**.
- Headphones with WORKSHOP10: discount 24.90 MAD, delivery 20.00 MAD, total
  **244.10 MAD**.
- Two headphones + one bottle: item subtotal **537.00 MAD**, so delivery is free.

The shop remains a local classroom simulation. Use fictional customer details.
