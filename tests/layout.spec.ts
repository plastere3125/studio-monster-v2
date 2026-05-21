import { test } from '@playwright/test'

test('full page final', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2000)

  // 01 Hero
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(600)
  await page.screenshot({ path: '/tmp/f01_hero.png' })

  // NEWDIA — transition + card top
  await page.evaluate(() => window.scrollTo(0, 5300))
  await page.waitForTimeout(900)
  await page.screenshot({ path: '/tmp/newdia_a_transition.png' })

  // NEWDIA — card center (services grid visible)
  await page.evaluate(() => window.scrollTo(0, 6100))
  await page.waitForTimeout(900)
  await page.screenshot({ path: '/tmp/newdia_b_card_center.png' })

  // NEWDIA — card center hover
  await page.mouse.move(950, 500)
  await page.waitForTimeout(1400)
  await page.screenshot({ path: '/tmp/newdia_c_card_hover.png' })

  // 02 About OBSERVE
  await page.evaluate(() => window.scrollTo(0, 1000))
  await page.waitForTimeout(900)
  await page.screenshot({ path: '/tmp/f02_about.png' })

  // 02 About DIRECTION
  await page.evaluate(() => window.scrollTo(0, 4500))
  await page.waitForTimeout(800)
  await page.screenshot({ path: '/tmp/f03_about_end.png' })

  // 03 Work header
  await page.evaluate(() => window.scrollTo(0, 5300))
  await page.waitForTimeout(600)
  await page.screenshot({ path: '/tmp/f04_work_header.png' })

  // NEWDIA card
  await page.evaluate(() => window.scrollTo(0, 6200))
  await page.waitForTimeout(600)
  await page.screenshot({ path: '/tmp/f05_newdia.png' })

  // PANGRAM hover
  await page.evaluate(() => window.scrollTo(0, 6750))
  await page.waitForTimeout(400)
  await page.mouse.move(400, 450)
  await page.waitForTimeout(900)
  await page.screenshot({ path: '/tmp/f06_pangram_hover.png' })

  // BUNYOUNG + Contact
  await page.evaluate(() => window.scrollTo(0, 7400))
  await page.waitForTimeout(600)
  await page.screenshot({ path: '/tmp/f07_bunyoung_contact.png' })

  // Contact full
  await page.evaluate(() => window.scrollTo(0, 9999999))
  await page.waitForTimeout(600)
  await page.screenshot({ path: '/tmp/f08_contact.png' })
})
