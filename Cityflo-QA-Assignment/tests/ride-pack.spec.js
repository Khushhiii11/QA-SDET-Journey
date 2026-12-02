const { test, expect } = require('@playwright/test');

const monthlySlug = 'unlimited-rides-30-days';

async function readJson(page, path, navigateTo) {
  const responsePromise = page.waitForResponse(response => {
    const url = new URL(response.url());
    return url.pathname === path && response.request().method() === 'GET';
  });
  await page.goto(navigateTo);
  const response = await responsePromise;
  expect(response.ok(), `${path} should return a successful response`).toBeTruthy();
  return response.json();
}

test('Unlimited Monthly has no finite ride cap (PRD §4)', async ({ page }) => {
  const data = await readJson(page, '/api/v2/rides/get-lite-pack-details-with-plans/', '/rides');
  const monthly = data.plans.find(plan => plan.plan_slug === monthlySlug);
  expect(monthly, 'monthly plan should be offered').toBeTruthy();
  expect(monthly.validity_days).toBe(30);
  // Unlimited means no finite ride cap; the current response returns 50.
  expect(monthly.no_of_rides == null).toBeTruthy();
});

test('monthly plan renewal amount matches the PRD flat ₹3,000 (PRD §3)', async ({ page }) => {
  const data = await readJson(page, '/api/v2/payments/ride-pack-autorenew/', '/ride-pack');
  const monthly = data.available_plans.find(plan => plan.plan_slug === monthlySlug);
  expect(monthly, 'monthly renewal plan should be available').toBeTruthy();
  expect(monthly.amount).toBe(3000);
});

test('the UI does not promise renewal when backend auto-renew is off (PRD §6)', async ({ page }) => {
  const data = await readJson(page, '/api/v2/payments/ride-pack-autorenew/', '/ride-pack');
  if (!data.has_autorenew) {
    await expect(page.getByText(/renews at the regular price/i)).toHaveCount(0);
  }
});

test('active pack validity text agrees with the home API', async ({ page }) => {
  const data = await readJson(page, '/api/users/get-home-data-main/', '/rides');
  const validity = data.ride_pack_card?.validity_text;
  expect(validity, 'active pack validity should be returned').toBeTruthy();
  await expect(page.getByText(validity, { exact: true })).toBeVisible();
});

