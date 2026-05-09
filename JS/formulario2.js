// ======================================================
// VALIDACIÓN FORMULARIO REGISTRO
// ======================================================

const formulario = document.getElementById('registroForm');

// EVENTO SUBMIT
formulario.addEventListener('submit', validarRegistro);

// ======================================================
// VALIDAR REGISTRO
// ======================================================

function validarRegistro(event) {

    // EVITAR RECARGA
    event.preventDefault();

    // OBTENER DATOS
    const usuario = document.getElementById('reg-usuario').value.trim();

    const email = document.getElementById('reg-email').value.trim();

    const pass = document.getElementById('reg-pass').value;

    const passRep = document.getElementById('reg-pass-rep').value;

    const mensajeEl = document.getElementById('mensaje-registro');

    // LIMPIAR MENSAJE
    mensajeEl.textContent = '';

    // ======================================================
    // CAMPOS VACÍOS
    // ======================================================

    if (
        usuario === '' ||
        email === '' ||
        pass === '' ||
        passRep === ''
    ) {

        mostrarError(
            mensajeEl,
            '⚠️ Todos los campos son obligatorios.'
        );

        return;
    }

    // ======================================================
    // VALIDAR EMAIL
    // ======================================================

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(email)) {

        mostrarError(
            mensajeEl,
            '⚠️ El correo electrónico no es válido.'
        );

        return;
    }

    // ======================================================
    // CONTRASEÑA MÍNIMA
    // ======================================================

    if (pass.length < 6) {

        mostrarError(
            mensajeEl,
            '⚠️ La contraseña debe tener mínimo 6 caracteres.'
        );

        return;
    }

    // ======================================================
    // CONTRASEÑAS IGUALES
    // ======================================================

    if (pass !== passRep) {

        mostrarError(
            mensajeEl,
            '⚠️ Las contraseñas no coinciden.'
        );

        return;
    }

    // ======================================================
    // TODO CORRECTO
    // ======================================================

    mostrarExito(
        mensajeEl,
        '✅ Registro exitoso.'
    );

    // REDIRECCIÓN
    setTimeout(() => {

        window.location.href = 'cargando.html';

    }, 1500);
}

// ======================================================
// MOSTRAR / OCULTAR CONTRASEÑA
// ======================================================

function togglePassword(inputId, iconEl) {

    const input = document.getElementById(inputId);

    // MOSTRAR
    if (input.type === 'password') {

        input.type = 'text';

        iconEl.classList.replace(
            'bx-show-alt',
            'bx-hide'
        );

    }

    // OCULTAR
    else {

        input.type = 'password';

        iconEl.classList.replace(
            'bx-hide',
            'bx-show-alt'
        );
    }
}

// ======================================================
// MENSAJES ERROR
// ======================================================

function mostrarError(elemento, mensaje) {

    elemento.textContent = mensaje;

    elemento.style.color = '#ff3b3b';

    elemento.style.fontWeight = '600';

    elemento.style.marginTop = '10px';
}

// ======================================================
// MENSAJES ÉXITO
// ======================================================

function mostrarExito(elemento, mensaje) {

    elemento.textContent = mensaje;

    elemento.style.color = '#00c853';

    elemento.style.fontWeight = '600';

    elemento.style.marginTop = '10px';
}