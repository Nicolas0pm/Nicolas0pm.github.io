import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const errores: string[] = [];

test.beforeEach(async ({ page }) => {
  errores.length = 0;
  page.on('console', (m) => m.type() === 'error' && errores.push(m.text()));
  page.on('pageerror', (e) => errores.push(e.message));
  await page.goto('/');
});

test('carga con un solo h1, sin errores de consola ni violaciones de CSP', async ({ page }) => {
  await expect(page).toHaveTitle(/Nicolás Rodríguez/);
  await expect(page.locator('h1')).toHaveCount(1);
  await page.waitForLoadState('networkidle');
  expect(errores).toEqual([]);
});

test('cada enlace interno apunta a un id existente', async ({ page }) => {
  const anclas = await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
  for (const h of new Set(anclas)) await expect(page.locator(h), h).toHaveCount(1);
});

test('las imágenes cargan y tienen alt y dimensiones', async ({ page }) => {
  for (const img of await page.locator('img').all()) {
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveAttribute('alt', /.+/);
    await expect(img).toHaveAttribute('width', /\d+/);
    await expect(img).toHaveAttribute('height', /\d+/);
    await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
  }
});

test('JSON-LD válido de tipo Person', async ({ page }) => {
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  const datos = JSON.parse(json!);
  expect(datos['@type']).toBe('Person');
  expect(datos.sameAs.length).toBeGreaterThan(0);
});

for (const tema of ['dark', 'light'] as const) {
  test(`accesibilidad WCAG AA sin violaciones (tema ${tema})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: tema, reducedMotion: 'reduce' });
    await page.reload();
    const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    expect(r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
}

test('el botón de tema cambia y recuerda la elección', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.reload();
  await page.getByRole('button', { name: 'Cambiar a tema claro' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('button', { name: 'Cambiar a tema oscuro' })).toBeVisible();
});

test('menú móvil accesible', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'solo en móvil');
  const boton = page.locator('#boton-menu');
  const nav = page.getByRole('navigation', { name: 'Principal' });
  await expect(boton).toHaveAccessibleName('Abrir menú');
  await expect(nav).toBeHidden();
  await boton.click();
  await expect(nav.getByRole('link', { name: 'Contacto' })).toBeVisible();
  await expect(boton).toHaveAccessibleName('Cerrar menú');
  await expect(boton).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(boton).toHaveAttribute('aria-expanded', 'false');
  await expect(boton).toBeFocused();
});

test.describe('seguridad', () => {
  test('CSP estricta presente', async ({ page }) => {
    const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    expect(csp).toContain("default-src 'none'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).not.toContain('unsafe');
  });

  test('enlaces externos con noopener noreferrer y solo https/mailto', async ({ page }) => {
    const enlaces = await page.locator('a[href]').evaluateAll((as) =>
      as.map((a) => ({ href: a.getAttribute('href')!, target: a.getAttribute('target'), rel: a.getAttribute('rel') })),
    );
    for (const e of enlaces) {
      expect(e.href, e.href).toMatch(/^(#|\/|https:\/\/|mailto:)/);
      if (e.target === '_blank') {
        expect(e.rel, e.href).toContain('noopener');
        expect(e.rel, e.href).toContain('noreferrer');
      }
    }
  });

  // El teléfono no aparece en la página; el PDF de la hoja de vida sí lo incluye (decisión del usuario).
  test('la página no muestra el teléfono', async ({ page }) => {
    expect(await page.content()).not.toContain('tel:');
    const texto = await page.locator('body').innerText();
    expect(texto).not.toMatch(/\+57|\b3\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/);
  });

  test('no carga recursos de terceros', async ({ page }) => {
    const externos: string[] = [];
    page.on('request', (r) => {
      if (!r.url().startsWith('http://localhost:4173')) externos.push(r.url());
    });
    await page.reload();
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForLoadState('networkidle');
    expect(externos).toEqual([]);
  });
});

test('sin desborde horizontal en pantallas estrechas', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const desborda = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(desborda).toBe(false);
});

test('con animaciones, todo el contenido termina visible al hacer scroll', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.reload();
  for (const el of await page.locator('.revelar').all()) {
    await el.scrollIntoViewIfNeeded();
    await expect(el).toHaveClass(/visible/);
  }
});

test('menú móvil: el foco va del botón a los enlaces y se cierra al salir con Tab', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'solo en móvil');
  const boton = page.locator('#boton-menu');
  await boton.click();
  await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link').first()).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(boton).toBeFocused();
  await page.keyboard.press('Tab');
  for (let i = 0; i < 5; i++) await page.keyboard.press('Tab');
  await expect(boton).toHaveAttribute('aria-expanded', 'false');
});

test('el botón de CV descarga un PDF existente', async ({ page, request }) => {
  const enlace = page.locator('.hero__ctas a[download]');
  await expect(enlace).toHaveAccessibleName(/Descargar CV/);
  const r = await request.get((await enlace.getAttribute('href'))!);
  expect(r.status()).toBe(200);
  expect((await r.body()).subarray(0, 5).toString()).toBe('%PDF-');
});
