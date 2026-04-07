/**
 * contact.js — Validación del formulario de contacto y envío
 *
 * INTEGRACIÓN:
 * Para enviar el formulario a un endpoint real, descomenta y configura
 * UNA de las siguientes opciones:
 *
 * OPCIÓN A — Formspree (sin backend, rápido):
 *   1. Crear cuenta en formspree.io
 *   2. Crear nuevo form → copiar el endpoint
 *   3. Cambiar FORM_ENDPOINT por tu URL de Formspree
 *   4. Descomentar el bloque de Formspree en submitForm()
 *
 * OPCIÓN B — EmailJS (sin backend, email directo):
 *   1. Crear cuenta en emailjs.com
 *   2. Crear servicio + template
 *   3. Copiar Service ID y Template ID
 *   4. Descomentar el bloque de EmailJS en submitForm()
 *
 * OPCIÓN C — Endpoint interno SAASA:
 *   Cambiar FORM_ENDPOINT por la URL de la API interna.
 *
 * @module contact
 */

// const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

const VALIDATORS = {
  nombre:   v => v.trim().length >= 2,
  area:     v => v !== '',
  correo:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.includes('saasa'),
  tipo:     v => v !== '',
  mensaje:  v => v.trim().length >= 20
};

const ERROR_MESSAGES = {
  nombre:   'Ingresa tu nombre completo',
  area:     'Selecciona tu área de trabajo',
  correo:   'Ingresa tu correo corporativo @saasa.com.pe',
  tipo:     'Selecciona el tipo de solicitud',
  mensaje:  'Describe tu idea o problema (mínimo 20 caracteres)'
};

/**
 * Inicializa la validación y envío del formulario de contacto.
 */
export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  // Validación en tiempo real por campo
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) validateField(field);
    });
  });

  // Submit
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateAll(form)) return;
    await submitForm(form);
  });
}

/**
 * Valida un campo individual y muestra/oculta el error.
 * @param {HTMLElement} field
 * @returns {boolean}
 */
function validateField(field) {
  const name      = field.name;
  const validator = VALIDATORS[name];
  if (!validator) return true;

  const isValid = validator(field.value);
  field.classList.toggle('error', !isValid);

  let errorEl = field.parentElement.querySelector('.form-error');
  if (!isValid) {
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'form-error';
      errorEl.style.cssText = 'color:var(--clr-error);font-size:var(--fs-xs);margin-top:4px;display:block';
      field.parentElement.appendChild(errorEl);
    }
    errorEl.textContent = ERROR_MESSAGES[name] ?? 'Campo inválido';
  } else {
    errorEl?.remove();
  }

  return isValid;
}

/**
 * Valida todos los campos del formulario.
 * @param {HTMLFormElement} form
 * @returns {boolean}
 */
function validateAll(form) {
  let valid = true;
  form.querySelectorAll('input[name], select[name], textarea[name]').forEach(field => {
    if (!validateField(field)) valid = false;
  });
  return valid;
}

/**
 * Envía el formulario al endpoint configurado.
 * @param {HTMLFormElement} form
 */
async function submitForm(form) {
  const submitBtn = form.querySelector('[type="submit"]');
  const original  = submitBtn?.textContent;
  if (submitBtn) {
    submitBtn.disabled     = true;
    submitBtn.textContent  = 'Enviando...';
  }

  try {
    // ── OPCIÓN A: Formspree ──────────────────────────────────────
    // const data = new FormData(form);
    // const res  = await fetch(FORM_ENDPOINT, {
    //   method: 'POST',
    //   body: data,
    //   headers: { Accept: 'application/json' }
    // });
    // if (!res.ok) throw new Error('Error en el envío');

    // ── OPCIÓN B: EmailJS ────────────────────────────────────────
    // await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form);

    // ── SIMULACIÓN (quitar en producción) ────────────────────────
    await new Promise(r => setTimeout(r, 1200));

    showSuccess(form);
  } catch (err) {
    console.error('Error al enviar formulario:', err);
    showError(form);
  } finally {
    if (submitBtn) {
      submitBtn.disabled    = false;
      submitBtn.textContent = original;
    }
  }
}

function showSuccess(form) {
  form.classList.add('hidden');
  form.style.display = 'none';
  const success = document.getElementById('form-success');
  if (success) {
    success.classList.add('visible');
    success.style.display = 'flex';
  }
}

function showError(form) {
  let toast = form.querySelector('.form-send-error');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'form-send-error';
    toast.style.cssText = 'color:var(--clr-error);background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);border-radius:var(--radius-md);padding:var(--sp-3) var(--sp-4);margin-top:var(--sp-4);font-size:var(--fs-sm)';
    form.appendChild(toast);
  }
  toast.textContent = '⚠️ Hubo un error al enviar. Intenta nuevamente o escríbenos directamente al correo del área.';
  setTimeout(() => toast.remove(), 6000);
}
