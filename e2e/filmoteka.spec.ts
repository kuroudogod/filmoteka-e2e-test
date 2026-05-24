import { test, expect } from '@playwright/test'

test.describe('Фильмотека', () => {

  test('главная перенаправляет на /movies', async ({ page }) => {
    await page.goto('/')
    await page.waitForURL('/movies')
    await expect(page.locator('h1')).toContainText('Список фильмов')
  })

  test('показывает все фильмы', async ({ page }) => {
    await page.goto('/movies')
    await expect(page.locator('text=Такси')).toBeVisible()
    await expect(page.locator('text=Люси')).toBeVisible()
    await expect(page.locator('text=Железный человек')).toBeVisible()
    await expect(page.locator('text=Грань будущего')).toBeVisible()
    await expect(page.locator('text=Шрек')).toBeVisible()
    await expect(page.locator('text=Титаник')).toBeVisible()
  })
  test('клик на фильм открывает страницу фильма', async ({ page }) => {
    await page.goto('/movies')
    await page.click('text=Такси')
    expect(page.url()).toContain('/movies/%D0%A2%D0%B0%D0%BA%D1%81%D0%B8')
    await expect(page.locator('text=1998')).toBeVisible()
    await expect(page.locator('text=Комедия')).toBeVisible()
  })

  test('кнопка Назад возвращает к списку', async ({ page }) => {
    await page.goto('/movies/Такси')
    await page.click('text=Назад')
    expect(page.url()).toBe('http://localhost:5173/movies')
    await expect(page.locator('text=Список фильмов')).toBeVisible()
  })

  test('несуществующий фильм показывает ошибку', async ({ page }) => {
    await page.goto('/movies/НеизвестныйФильм')
    await expect(page.locator('text=Фильм не найден')).toBeVisible()
  })

})