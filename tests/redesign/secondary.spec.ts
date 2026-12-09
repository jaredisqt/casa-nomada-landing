import { test, expect } from "@playwright/test";

test.describe("vistas secundarias: tipografía, layout real y cero overflow horizontal", () => {
  for (const route of [
    { path: "/servicios", heading: "Sistemas" },
    { path: "/clientes", heading: "Proyectos" },
    { path: "/contacto", heading: "Hagamos" },
  ]) {
    test(`${route.path} renderiza h1 con escala editorial real sin overflow ni errores`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(route.path);

      const h1 = page.getByRole("heading", { level: 1 });
      await expect(h1).toContainText(route.heading);

      // Verifica que los estilos Tailwind se hayan compilado y aplicado (nunca 16px por defecto)
      const fontSize = await h1.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
      expect(fontSize).toBeGreaterThanOrEqual(36);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
      expect(errors).toEqual([]);
    });
  }

  test("404 personalizada muestra mensaje editorial y regreso al inicio", async ({ page }) => {
    await page.goto("/ruta-que-no-existe");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("rumbo");
    const cta = page.getByRole("link", { name: "Volver al inicio", exact: true });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", "/");
    const icons = await page.locator('link[rel="icon"]').evaluateAll((links) =>
      links.map((link) => decodeURIComponent(link.getAttribute("href") ?? "")),
    );
    expect(icons).toEqual(["/cn-isotipos/CN_V2Isotipo 6.png"]);
  });
});

test.describe("/servicios: capítulos de las disciplinas", () => {
  test("muestra las 5 disciplinas con su pieza visual y enlace contextual", async ({
    page,
  }) => {
    await page.goto("/servicios");

    for (const id of ["estrategia", "branding", "contenido", "ads", "desarrollo"]) {
      await expect(page.locator(`article#${id}`)).toBeAttached();
    }

    // Verifica que el contenedor multimedia principal tenga dimensiones reales (no colapsado)
    const firstMediaBox = await page
      .locator("article#estrategia .reveal-clip")
      .first()
      .boundingBox();
    expect(firstMediaBox?.height ?? 0).toBeGreaterThanOrEqual(200);

    const quoteLink = page.locator('article#branding a[href="/contacto?servicio=branding"]');
    await expect(quoteLink).toBeVisible();
  });
});

test.describe("/clientes: galerías multi-imagen, filtros y modal <dialog>", () => {
  test("anclas #laut, #madan, #unilabor y #7quince existen como paneles clickeables", async ({
    page,
  }) => {
    await page.goto("/clientes#7quince");
    for (const id of ["laut", "madan", "unilabor", "7quince"]) {
      const article = page.locator(`article[id="${id}"]`);
      await expect(article).toHaveCount(1);
      // Todo el panel es un solo botón que abre la ficha del caso
      await expect(article.getByRole("button", { name: /^Ver el caso / })).toHaveCount(1);
    }
  });

  test("filtra el archivo creativo de 12 piezas por categoría actualizando aria-pressed", async ({
    page,
  }) => {
    await page.goto("/clientes");
    await expect(page.locator("#archivo .portfolio-vt-card")).toHaveCount(12);

    const brandingBtn = page
      .locator("#archivo")
      .getByRole("button", { name: "Branding", exact: true });
    await brandingBtn.click();
    await expect(brandingBtn).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#archivo .portfolio-vt-card")).toHaveCount(3);
  });

  test("abre ficha en <dialog> modal con galería adicional y cierra con Escape", async ({
    page,
  }) => {
    await page.goto("/clientes");
    const dialog = page.locator("dialog.case-dialog");
    await expect(dialog).not.toHaveAttribute("open", "");

    await page
      .locator("article#laut")
      .getByRole("button", { name: "Ver el caso" })
      .click();
    await expect(dialog).toHaveAttribute("open", "");
    await expect(dialog.getByRole("heading", { level: 1 })).toContainText("Laut");

    await page.keyboard.press("Escape");
    await expect(dialog).not.toHaveAttribute("open", "");
  });

  test("el monograma de respaldo no se anuncia como logo del cliente", async ({ page }) => {
    await page.goto("/clientes");
    await page.locator("#archivo").getByRole("button", { name: /Dirección Gastronómica/ }).click();
    const dialog = page.getByRole("dialog", { name: "Dirección Gastronómica" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("img", { name: "Logo de Dirección Gastronómica" })).toHaveCount(0);
    await expect(dialog.locator('img[src*="CN_VIsotipo"][alt=""][aria-hidden="true"]')).toBeVisible();
  });
});

test.describe("/contacto: etiquetas alineadas, limpieza solicitada y envío", () => {
  test("alinea checkbox con etiquetas amplias, omite bloques retirados y envía formulario", async ({
    page,
  }) => {
    await page.goto("/contacto?servicio=branding");

    // Bloques retirados a petición del usuario
    await expect(page.getByText("Inversión estimada")).toHaveCount(0);
    await expect(page.getByText("Tabasco, México")).toHaveCount(0);
    await expect(page.getByText("Nuevo León, México")).toHaveCount(0);

    // El botón primario no repite el texto "Agendar conversación"
    const submitBtn = page.getByRole("button", { name: "Agendar conversación" });
    await expect(submitBtn).toBeVisible();
    const rawSubmitText = (await submitBtn.innerText()).trim();
    expect(rawSubmitText).toBe("Agendar conversación");

    // Checkbox preseleccionado y alineado verticalmente con su etiqueta amplia
    const brandingCheckbox = page.locator("#srv-pill-branding");
    const brandingLabel = page.locator('label[for="srv-pill-branding"]');
    await expect(brandingCheckbox).toBeChecked();

    const [cbBox, lblBox] = await Promise.all([
      brandingCheckbox.boundingBox(),
      brandingLabel.boundingBox(),
    ]);
    expect(lblBox?.height ?? 0).toBeGreaterThanOrEqual(48);
    const cbCenterY = (cbBox?.y ?? 0) + (cbBox?.height ?? 0) / 2;
    const lblCenterY = (lblBox?.y ?? 0) + (lblBox?.height ?? 0) / 2;
    expect(Math.abs(cbCenterY - lblCenterY)).toBeLessThanOrEqual(4);

    // Espacio inferior amplio al final de las preguntas frecuentes
    const faqPaddingBottom = await page
      .locator('section[aria-labelledby="contacto-faq-heading"]')
      .evaluate((el) => parseFloat(getComputedStyle(el).paddingBottom));
    expect(faqPaddingBottom).toBeGreaterThanOrEqual(120);

    // Validación diferida y envío exitoso
    const nameInput = page.locator("#contact-name");
    await expect(nameInput).toHaveAttribute("aria-invalid", "false");

    await submitBtn.click();
    await expect(nameInput).toBeFocused();
    await expect(nameInput).toHaveAttribute("aria-invalid", "true");

    await nameInput.fill("Ana Sofía Garza");
    await page.locator("#contact-email").fill("ana@ejemplo.com");
    await page
      .locator("#contact-message")
      .fill("Queremos desarrollar el branding e identidad digital de nuestro hotel.");
    await submitBtn.click();

    await expect(page.getByRole("heading", { name: "¡Mensaje recibido!" })).toBeVisible({
      timeout: 3_000,
    });
  });
});
