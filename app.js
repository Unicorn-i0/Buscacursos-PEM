// ==========================================================
// 1. CONFIGURACIÓN Y ESTRUCTURAS DE DATOS GLOBALES
// ==========================================================

const ALMUERZO_DURACION = 60; 
const ALMUERZO_INICIO = 14 * 60 + 20; // 14:20 PM
const ALMUERZO_FIN = 15 * 60 + 20;    // 15:20 PM

const TIME_SLOTS = [
    { start: "08:30", end: "10:00" }, 
    { start: "10:00", end: "11:30" }, 
    { start: "11:30", end: "13:00" }, 
    { start: "13:00", end: "14:20" }, 
    { start: "14:20", end: "15:20", isLunch: true }, 
    { start: "15:20", end: "16:50" }, 
    { start: "16:50", end: "18:20" }, 
    { start: "18:20", end: "19:50" }, 
    { start: "19:50", end: "21:20" }, 
    { start: "21:20", end: "22:50" }, 
];

let horarioSeleccionado = []; 

const scheduleTableBody = document.getElementById('schedule-body');
const courseSearchInput = document.getElementById('course-search');
const courseResultsDiv = document.getElementById('course-results');
const sectionSelectionDiv = document.getElementById('section-selection');
const selectedCoursesList = document.getElementById('selected-courses');

// ==========================================================
// 2. UTILIDADES
// ==========================================================

function timeToMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
}

function findSlotTime(courseStartTimeStr) {
    const courseStartTimeMins = timeToMinutes(courseStartTimeStr);
    for (const slot of TIME_SLOTS) {
        const slotStartTimeMins = timeToMinutes(slot.start);
        const slotEndTimeMins = timeToMinutes(slot.end);
        if (courseStartTimeMins >= slotStartTimeMins && courseStartTimeMins < slotEndTimeMins) {
            return slot.start;
        }
    }
    return null; 
}

function limpiarTexto(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// Índice de profesores: nombre -> secciones que dicta (un campo puede traer varios separados por ";")
const indiceProfesores = (() => {
    const mapa = new Map();
    datosCursos.forEach(curso => curso.secciones.forEach(seccion => {
        (seccion.profesor || '').split(';').map(p => p.trim()).filter(Boolean).forEach(nombre => {
            const norm = limpiarTexto(nombre);
            if (norm === 'sin asignar' || norm === 'por confirmar') return;
            if (!mapa.has(norm)) mapa.set(norm, { nombre, norm, entradas: [] });
            mapa.get(norm).entradas.push({ curso, seccion });
        });
    }));
    return [...mapa.values()].sort((x, y) => x.nombre.localeCompare(y.nombre, 'es'));
})();

// ==========================================================
// 3. GENERACIÓN DEL HORARIO
// ==========================================================

function generateScheduleGrid() {
    scheduleTableBody.innerHTML = ''; 
    TIME_SLOTS.forEach(slot => {
        const row = document.createElement('tr');
        const startTime = slot.start;
        const endTime = slot.end;

        const timeCell = document.createElement('td');
        timeCell.textContent = `${startTime} - ${endTime}`;
        timeCell.classList.add('time-label');
        row.appendChild(timeCell);

        const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']; 
        days.forEach(day => {
            const dayCell = document.createElement('td');
            dayCell.dataset.day = day;
            dayCell.dataset.slotTime = startTime; 
            
            if (slot.isLunch) {
                dayCell.textContent = "ALMUERZO";
                dayCell.classList.add('lunch-break');
            }
            row.appendChild(dayCell);
        });
        scheduleTableBody.appendChild(row);
    });
}

// ==========================================================
// 4. LÓGICA DE TOPES Y ALERTAS
// ==========================================================

function checkConflict(nuevoBloque) {
    const inicioNuevo = timeToMinutes(nuevoBloque.inicio);
    const finNuevo = timeToMinutes(nuevoBloque.fin);

    if (nuevoBloque.dia !== 'Sábado' && inicioNuevo < ALMUERZO_FIN && finNuevo > ALMUERZO_INICIO) {
        return true;
    }

    for (const cursoSeleccionado of horarioSeleccionado) {
        if (cursoSeleccionado.sigla === nuevoBloque.sigla && cursoSeleccionado.seccionId === nuevoBloque.seccionId) continue; 
        for (const bloqueExistente of cursoSeleccionado.horario) {
            if (bloqueExistente.dia === nuevoBloque.dia) {
                const inicioExistente = timeToMinutes(bloqueExistente.inicio);
                const finExistente = timeToMinutes(bloqueExistente.fin);
                if (inicioNuevo < finExistente && finNuevo > inicioExistente) return true; 
            }
        }
    }
    return false;
}

function obtenerListadoDeConflictos(seccion, cursoSigla) {
    let conflictos = [];
    seccion.horario.forEach(bloque => {
        const inicioNuevo = timeToMinutes(bloque.inicio);
        const finNuevo = timeToMinutes(bloque.fin);

        if (bloque.dia !== 'Sábado' && inicioNuevo < ALMUERZO_FIN && finNuevo > ALMUERZO_INICIO) {
            if (!conflictos.includes("Horario de Almuerzo institucional")) conflictos.push("Horario de Almuerzo institucional");
        }

        horarioSeleccionado.forEach(cursoSeleccionado => {
            if (cursoSeleccionado.sigla === cursoSigla) return; 
            cursoSeleccionado.horario.forEach(bloqueExistente => {
                if (bloqueExistente.dia === bloque.dia) {
                    const inicioExistente = timeToMinutes(bloqueExistente.inicio);
                    const finExistente = timeToMinutes(bloqueExistente.fin);
                    if (inicioNuevo < finExistente && finNuevo > inicioExistente) {
                        const descripcion = `${cursoSeleccionado.sigla} - Secc. ${cursoSeleccionado.seccionId} (${cursoSeleccionado.nombre})`;
                        if (!conflictos.includes(descripcion)) conflictos.push(descripcion);
                    }
                }
            });
        });
    });
    return conflictos;
}

// ==========================================================
// 5. MANEJO DE SELECCIÓN Y PREVISUALIZACIÓN
// ==========================================================

function formatScheduleSummary(horario) {
    return horario.map(bloque => `${bloque.dia}: ${bloque.inicio}-${bloque.fin} (${bloque.tipo})`).join(' | ');
}

function crearOpcionSeccion(curso, seccion, tituloLinea, textoBoton) {
    const sectionContainer = document.createElement('div');
    sectionContainer.classList.add('section-option');

    const button = document.createElement('button');
    button.textContent = textoBoton;
    button.classList.add('section-btn');
    
    const isAdded = horarioSeleccionado.some(c => c.sigla === curso.sigla && c.seccionId === seccion.id);
    button.disabled = isAdded;
    if (isAdded) button.textContent += " (Agregada)";

    const summarySpan = document.createElement('span');
    summarySpan.classList.add('schedule-summary');
    summarySpan.innerHTML = `<span class="profesor-label">${tituloLinea}</span><span class="horario-label">${formatScheduleSummary(seccion.horario)}</span>`;

    const removePreview = () => renderSchedule(); 

    const previewSchedule = () => {
        renderSchedule(); 
        
        seccion.horario.forEach(bloque => {
            const slotStartTime = findSlotTime(bloque.inicio);
            if (!slotStartTime) return;
            const cell = scheduleTableBody.querySelector(`td[data-day="${bloque.dia}"][data-slot-time="${slotStartTime}"]`);
            
            if (cell && !cell.classList.contains('lunch-break')) {
                // AQUÍ ESTÁ LA MAGIA: Comprueba el conflicto bloque por bloque, no por sección entera
                const blockConflict = checkConflict({ ...bloque, sigla: curso.sigla, seccionId: seccion.id });
                
                const previewDiv = document.createElement('div');
                previewDiv.classList.add('course-block', 'preview-block');
                previewDiv.style.backgroundColor = getCourseColor(curso.sigla);
                
                if (blockConflict) {
                    previewDiv.classList.add('preview-conflict');
                }
                
                previewDiv.innerHTML = `
                    <span style="font-weight: bold;">${curso.sigla}-${seccion.id}</span>
                    <span>${bloque.tipo}</span>
                `;
                cell.appendChild(previewDiv);
            }
        });
    };
    
    if (!isAdded) {
        sectionContainer.addEventListener('mouseenter', previewSchedule);
        sectionContainer.addEventListener('mouseleave', removePreview);
    }
    
    // CORRECCIÓN DEL MENSAJE: Ahora nombra ambos cursos involucrados
    button.onclick = () => {
        removePreview(); 
        const listaTope = obtenerListadoDeConflictos(seccion, curso.sigla);
        
        if (listaTope.length > 0) {
            const mensaje = `¡ADVERTENCIA DE TOPE DE HORARIO!\n\nEl curso que deseas agregar:\n▶ ${curso.sigla} - ${curso.nombre} (Secc. ${seccion.id})\n\nTopa en el horario con el siguiente curso ya inscrito:\n${listaTope.map(t => `▶ ${t}`).join('\n')}\n\n¿Deseas agregarlo de todas formas?`;
            
            const confirmar = confirm(mensaje);
            if (!confirmar) return; 
        }
        
        const indexToRemove = horarioSeleccionado.findIndex(c => c.sigla === curso.sigla);
        if (indexToRemove !== -1) removeCourse(horarioSeleccionado[indexToRemove].sigla, horarioSeleccionado[indexToRemove].seccionId); 
        
        addCourseToSchedule(curso, seccion);
        courseSearchInput.value = '';
        searchCourses(); 
        sectionSelectionDiv.innerHTML = '';
    };
    
    sectionContainer.appendChild(button);
    sectionContainer.appendChild(summarySpan);
    return sectionContainer;
}

function displaySections(curso, carrera) {
    // carrera (opcional): muestra solo las secciones de esa carrera ('' = secciones sin carrera informada)
    const secciones = carrera === undefined
        ? curso.secciones
        : curso.secciones.filter(s => carrera === '' ? carrerasDeSeccion(s).length === 0 : carrerasDeSeccion(s).includes(carrera));
    const sufijo = carrera ? ` · ${etiquetaCarrera(carrera)}` : '';
    sectionSelectionDiv.innerHTML = `<h3>Secciones de ${curso.sigla} - ${curso.nombre}${sufijo}:</h3>`;
    const scrollContainer = document.createElement('div');
    scrollContainer.classList.add('sections-scroll-container');
    secciones.forEach(seccion => {
        const profTexto = seccion.profesor || 'Por confirmar';
        scrollContainer.appendChild(crearOpcionSeccion(curso, seccion, `👤 ${profTexto}`, `Sección ${seccion.id}`));
    });
    sectionSelectionDiv.appendChild(scrollContainer);
}

function displayProfesor(prof) {
    sectionSelectionDiv.innerHTML = `<h3>Ramos de ${prof.nombre}:</h3>`;
    const scrollContainer = document.createElement('div');
    scrollContainer.classList.add('sections-scroll-container');
    prof.entradas.forEach(({ curso, seccion }) => {
        scrollContainer.appendChild(crearOpcionSeccion(curso, seccion, `${curso.sigla} · ${curso.nombre}`, `${curso.sigla}-${seccion.id}`));
    });
    sectionSelectionDiv.appendChild(scrollContainer);
}

function addCourseToSchedule(curso, seccion) {
    horarioSeleccionado.push({ sigla: curso.sigla, nombre: curso.nombre, seccionId: seccion.id, horario: seccion.horario, profesor: seccion.profesor || 'Por confirmar' });
    renderSchedule(); 
    renderSelectedList();
}

function removeCourse(sigla, seccionId) {
    horarioSeleccionado = horarioSeleccionado.filter(c => !(c.sigla === sigla && c.seccionId === seccionId));
    renderSchedule(); 
    renderSelectedList();
}

// ==========================================================
// 6. RENDERIZADO Y BUSCADOR
// ==========================================================

function renderSchedule() {
    scheduleTableBody.querySelectorAll('td:not(.time-label):not(.lunch-break)').forEach(cell => cell.innerHTML = '');
    horarioSeleccionado.forEach(curso => {
        curso.horario.forEach(bloque => {
            const hasConflict = checkConflict({ ...bloque, sigla: curso.sigla, seccionId: curso.seccionId });
            const slotStartTime = findSlotTime(bloque.inicio);
            if (!slotStartTime) return;
            const cell = scheduleTableBody.querySelector(`td[data-day="${bloque.dia}"][data-slot-time="${slotStartTime}"]`);
            
            if (cell && !cell.classList.contains('lunch-break')) {
                const blockDiv = document.createElement('div');
                blockDiv.classList.add('course-block');
                if (hasConflict) blockDiv.classList.add('conflict');
                blockDiv.style.backgroundColor = getCourseColor(curso.sigla);
                const profAbrev = curso.profesor ? curso.profesor.split(' ').slice(-2).join(' ') : '';
                blockDiv.innerHTML = `
                    <span class="block-sigla">${curso.sigla}-${curso.seccionId}</span>
                    <span class="block-tipo">${bloque.tipo}</span>
                    ${profAbrev ? `<span class="block-prof">${profAbrev}</span>` : ''}
                `;
                cell.appendChild(blockDiv);
            }
        });
    });
}

function renderSelectedList() {
    selectedCoursesList.innerHTML = '';
    if (horarioSeleccionado.length === 0) {
        selectedCoursesList.innerHTML = '<p style="color:#777; font-style:italic;">No hay cursos seleccionados.</p>';
        return;
    }
    const table = document.createElement('table');
    table.classList.add('selected-table');
    table.innerHTML = `<thead><tr><th>Código</th><th>Sec.</th><th>Nombre</th><th>Profesor</th><th></th></tr></thead><tbody></tbody>`;
    const tbody = table.querySelector('tbody');

    horarioSeleccionado.forEach(curso => {
        const tieneTope = curso.horario.some(bloque => checkConflict({ ...bloque, sigla: curso.sigla, seccionId: curso.seccionId }));
        const tr = document.createElement('tr');
        if (tieneTope) tr.classList.add('row-has-conflict'); 

        tr.innerHTML = `
            <td><span class="color-dot" style="background-color: ${getCourseColor(curso.sigla)}"></span><strong>${curso.sigla}</strong></td>
            <td>${curso.seccionId}</td>
            <td class="text-truncate" title="${curso.nombre}">${curso.nombre}</td>
            <td class="text-truncate profesor-cell" title="${curso.profesor || ''}">${curso.profesor || 'Por confirmar'}</td>
            <td><button class="action-remove-btn" data-sigla="${curso.sigla}" data-seccion="${curso.seccionId}">×</button></td>
        `;
        tbody.appendChild(tr);
    });
    selectedCoursesList.appendChild(table);

    document.querySelectorAll('.action-remove-btn').forEach(button => {
        button.onclick = (e) => removeCourse(e.target.dataset.sigla, e.target.dataset.seccion);
    });
}

// ==========================================================
// OPTATIVOS: cursos cuyo nombre empieza con "O." (o marcados con optativo: true en data.js).
// La carrera de cada sección viene en seccion.carrera (varias separadas por ";").
// ==========================================================
const REGEX_OPTATIVO = /^optativ[oa]s?$/;

function esOptativo(curso) {
    return curso.optativo === true || /^O\.\s/i.test((curso.nombre || '').trim());
}

function carrerasDeSeccion(seccion) {
    return (seccion.carrera || '').split(';').map(c => c.trim()).filter(Boolean);
}

// "371-ENFERMERIA (DIURNA)" -> "ENFERMERIA (DIURNA)"
function etiquetaCarrera(carrera) {
    return carrera.replace(/^\d+\s*-\s*/, '');
}

function mostrarOptativos(tokens) {
    const grupos = new Map();   // carrera -> { etiqueta, cursos }
    datosCursos.filter(esOptativo).forEach(curso => {
        const carreras = new Set();
        curso.secciones.forEach(s => {
            const cs = carrerasDeSeccion(s);
            (cs.length ? cs : ['']).forEach(c => carreras.add(c));
        });
        carreras.forEach(carrera => {
            const texto = limpiarTexto(`${curso.sigla} ${curso.nombre} ${carrera}`);
            if (!tokens.every(t => texto.includes(t))) return;
            if (!grupos.has(carrera)) grupos.set(carrera, { etiqueta: carrera ? etiquetaCarrera(carrera) : 'Sin carrera informada', cursos: [] });
            grupos.get(carrera).cursos.push(curso);
        });
    });

    if (grupos.size === 0) {
        courseResultsDiv.innerHTML = '<div class="result-item" style="color:#777; font-style:italic; cursor:default;">Sin optativos para esa búsqueda.</div>';
        return;
    }

    [...grupos.entries()]
        .sort((x, y) => x[1].etiqueta.localeCompare(y[1].etiqueta, 'es'))
        .forEach(([carrera, grupo]) => {
            const label = document.createElement('div');
            label.classList.add('result-group-label');
            label.textContent = `Optativos · ${grupo.etiqueta} (${grupo.cursos.length})`;
            courseResultsDiv.appendChild(label);
            grupo.cursos.sort((x, y) => x.sigla.localeCompare(y.sigla)).forEach(curso => {
                const item = document.createElement('div');
                item.classList.add('result-item');
                item.textContent = `${curso.sigla}: ${curso.nombre}`;
                item.onclick = () => displaySections(curso, carrera);
                courseResultsDiv.appendChild(item);
            });
        });
}

// Alias de búsqueda: al escribir la clave (en minúsculas) se muestran los cursos cuya sigla parte con estos prefijos.
// CFG = Formación General: EHC, EHI y CCD. Para agregar otro alias, añade una línea aquí.
const ALIAS_BUSQUEDA = {
    cfg: ['EHC', 'EHI', 'CCD']
};

function searchCourses() {
    renderSchedule(); 
    const query = limpiarTexto(courseSearchInput.value).trim();
    courseResultsDiv.innerHTML = '';

    // "optativo": lista los optativos agrupados por carrera; el resto de las palabras filtra por sigla, nombre o carrera
    const palabras = query.split(/\s+/).filter(Boolean);
    if (palabras.some(t => REGEX_OPTATIVO.test(t))) {
        mostrarOptativos(palabras.filter(t => !REGEX_OPTATIVO.test(t)));
        return;
    }

    // Alias: palabras como "cfg" se reemplazan por un grupo de siglas (ver ALIAS_BUSQUEDA)
    const prefijosAlias = [];
    const tokens = palabras.filter(t => {
        if (ALIAS_BUSQUEDA[t]) { prefijosAlias.push(...ALIAS_BUSQUEDA[t]); return false; }
        return true;
    });

    let cursos;
    if (prefijosAlias.length) {
        // Cursos cuya sigla parte con alguno de los prefijos; el resto de las palabras (si hay) filtra por sigla o nombre
        cursos = datosCursos
            .filter(curso => prefijosAlias.some(p => curso.sigla.toUpperCase().startsWith(p))
                && tokens.every(t => limpiarTexto(curso.sigla + ' ' + curso.nombre).includes(t)))
            .sort((x, y) => x.sigla.localeCompare(y.sigla));
    } else {
        cursos = datosCursos.filter(curso => 
            limpiarTexto(curso.sigla).includes(query) || limpiarTexto(curso.nombre).includes(query)
        );
    }
    // Profesores: solo con texto escrito; todas las palabras deben aparecer (en cualquier orden)
    const profesores = tokens.length
        ? indiceProfesores.filter(p => tokens.every(t => p.norm.includes(t)))
        : [];

    if (profesores.length) {
        const label = document.createElement('div');
        label.classList.add('result-group-label');
        label.textContent = `Profesores (${profesores.length})`;
        courseResultsDiv.appendChild(label);
        profesores.forEach(prof => {
            const item = document.createElement('div');
            item.classList.add('result-item', 'profesor-result');
            const n = prof.entradas.length;
            item.textContent = `👤 ${prof.nombre} · ${n} ${n === 1 ? 'sección' : 'secciones'}`;
            item.onclick = () => displayProfesor(prof);
            courseResultsDiv.appendChild(item);
        });
    }

    if (cursos.length) {
        if (profesores.length) {
            const label = document.createElement('div');
            label.classList.add('result-group-label');
            label.textContent = `Cursos (${cursos.length})`;
            courseResultsDiv.appendChild(label);
        }
        cursos.forEach(curso => {
            const resultItem = document.createElement('div');
            resultItem.classList.add('result-item');
            resultItem.textContent = `${curso.sigla}: ${curso.nombre}`;
            resultItem.onclick = () => displaySections(curso);
            courseResultsDiv.appendChild(resultItem);
        });
    }

    if (!profesores.length && !cursos.length) {
        courseResultsDiv.innerHTML = '<div class="result-item" style="color:#777; font-style:italic; cursor:default;">Sin resultados.</div>';
    }
}

function getCourseColor(sigla) {
    const colors = { 'INF101': '#4CAF50', 'MAT202': '#FF9800', 'INF303': '#2196F3', 'PEM101': '#673AB7', 'EHI036': '#00BCD4', 'INF305': '#FF5722', 'OPM037': '#E91E63', 'PEM001': '#8BC34A', 'PEM002': '#FFC107', 'PEM102': '#03A9F4', 'PEM103': '#CDDC39', 'EHI018': '#9C27B0', 'EHI021': '#009688', 'EHI022': '#607D8B', 'EHI030': '#795548', 'EHI031': '#F44336', 'EHI035': '#4CAF50', 'EHI037': '#FF9800', 'EHI038': '#2196F3', 'EHI039': '#673AB7', 'INF301': '#FF5722', 'INF401': '#00BCD4', 'INF403': '#9E9E9E', 'INF405': '#607D8B' };
    if (colors[sigla]) return colors[sigla];
    let hash = 0;
    for (let i = 0; i < sigla.length; i++) hash = sigla.charCodeAt(i) + ((hash << 5) - hash);
    return `hsl(${Math.abs(hash % 360)}, 60%, 45%)`;
}

function initApp() {
    generateScheduleGrid();
    searchCourses();
    courseSearchInput.addEventListener('input', searchCourses);
}

initApp();
