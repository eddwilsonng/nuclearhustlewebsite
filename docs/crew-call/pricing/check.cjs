const {chromium,expect}=require('@playwright/test');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try {
 const page=await browser.newPage({baseURL:process.argv[2],viewport:{width:390,height:844}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/study/pricing.html?v=1');
 await page.getByRole('button',{name:/^Standard/}).click();
 await expect(page.locator('.yours')).toHaveCSS('order','2');
 await expect(page.locator('.yours')).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await expect(page.locator('.yours strong')).toBeHidden();
 await page.getByRole('button',{name:/^Featured/}).press('Enter');
 await expect(page.locator('.yours')).toHaveCSS('order','0');
 await expect(page.locator('.yours strong')).toBeVisible();
 await page.locator('summary').first().press('Enter');
 await expect(page.locator('details p').first()).toBeVisible();
 for(const v of [2,3,1]){
 await page.locator(".proto-picker-item").nth(v-1).click();await expect(page).toHaveURL(new RegExp("v="+v+"$"));await page.reload();
 await expect(page.locator('h1')).toHaveCount(1);
 console.log(page.url(),await page.locator('h1').innerText());
 if(v===3){await page.locator('input').press('End');await expect(page.locator('output')).toHaveText('Days 31–60')}
 }
 await page.locator('.cta').click();
 await expect(page.locator('h1')).toHaveText('Post jobs, find talent.');
 console.log(page.url(),errors);expect(errors).toEqual([]);
 }finally{await browser.close()}
})()
