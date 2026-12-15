const datosCursos = [
    {
        sigla: "ADP101",
        nombre: "INTRODUCCIÓN A LA GESTIÓN PÚBLICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Moya Rodríguez Alexandra Paulina",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            }
        ]
    },
    {
        sigla: "ADP102",
        nombre: "INTRODUCCIÓN AL DERECHO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Gonzalez Cazorla Fabian",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D10" }
                ]
            }
        ]
    },
    {
        sigla: "ADP103",
        nombre: "MATEMÁTICAS PARA LA GESTIÓN PÚBLICA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Tapia Poblete María Victoria",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            }
        ]
    },
    {
        sigla: "ADP104",
        nombre: "ASUNTOS PÚBLICOS Y DEBERES POLÍTICOS CONTEMPORÁNEOS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Moraga Sepúlveda Ana María",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            }
        ]
    },
    {
        sigla: "ADP105",
        nombre: "TEORÍA DEL ESTADO Y DEL GOBIERNO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Moraga Sepúlveda Ana María",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            }
        ]
    },
    {
        sigla: "ADP301",
        nombre: "COMPORTAMIENTO ORGANIZACIONAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Córdova Sepúlveda Mikaela Ignacia",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            }
        ]
    },
    {
        sigla: "ADP302",
        nombre: "DERECHO ADMINISTRATIVO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Soto Muñoz Carlos Andrés",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B30" }
                ]
            }
        ]
    },
    {
        sigla: "ADP303",
        nombre: "PROBABILIDAD Y ESTADÍSTICA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Ortiz Vilches Cristóbal Ignacio",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            }
        ]
    },
    {
        sigla: "ADP304",
        nombre: "DISEÑO ORGANIZACIONAL Y GESTIÓN DE PROCESOS",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Palma Palma Luzmira Susan",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "ADP305",
        nombre: "FUNDAMENTOS DE MICROECONOMÍA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Labarca Conejeros Christian Andrés",
                carrera: "871-ADMINISTRACIÓN PÚBLICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A10" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            }
        ]
    },
    {
        sigla: "CCD001",
        nombre: "E. RECURSOS COMUNICATIVOS PARA LA PRODUCCIÓN DE TEXTOS",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Gómez Ortega Pilar Lourdes",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Arevalo Vargas Gabriela",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E72" }
                ]
            },
            {
                id: "4",
                cupos: 40,
                profesor: "Gómez Ortega Pilar Lourdes",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E82" }
                ]
            },
            {
                id: "5",
                cupos: 40,
                profesor: "Muñoz Albornoz Nicole Elizabeth",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E71" }
                ]
            },
            {
                id: "6",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E61" }
                ]
            },
            {
                id: "7",
                cupos: 40,
                profesor: "Fernández Santibáñez Mauricio Andrés",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E71" }
                ]
            },
            {
                id: "8",
                cupos: 40,
                profesor: "Fernández Santibáñez Mauricio Andrés",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E71" }
                ]
            },
            {
                id: "9",
                cupos: 40,
                profesor: "Henríquez Acuña Patricia Alejandra",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E70" }
                ]
            },
            {
                id: "10",
                cupos: 40,
                profesor: "Muñoz Albornoz Nicole Elizabeth",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            },
            {
                id: "11",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            },
            {
                id: "12",
                cupos: 40,
                profesor: "Arevalo Vargas Gabriela",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            },
            {
                id: "13",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E81" }
                ]
            },
            {
                id: "14",
                cupos: 40,
                profesor: "Mejias Peña Andrés Alberto",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            },
            {
                id: "15",
                cupos: 40,
                profesor: "Celis Bravo Gonzalo Alexis",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            },
            {
                id: "16",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-AUD" }
                ]
            },
            {
                id: "17",
                cupos: 40,
                profesor: "Henríquez Acuña Patricia Alejandra",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            },
            {
                id: "18",
                cupos: 40,
                profesor: "Arevalo Vargas Gabriela",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E51" }
                ]
            },
            {
                id: "19",
                cupos: 40,
                profesor: "Celis Bravo Gonzalo Alexis",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" }
                ]
            },
            {
                id: "20",
                cupos: 40,
                profesor: "Mejias Peña Andrés Alberto",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" }
                ]
            },
            {
                id: "21",
                cupos: 40,
                profesor: "Gárate Moya Yuri Marcelo",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" }
                ]
            },
            {
                id: "22",
                cupos: 40,
                profesor: "Mejias Peña Andrés Alberto",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" }
                ]
            },
            {
                id: "23",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" }
                ]
            },
            {
                id: "24",
                cupos: 40,
                profesor: "Guerrero Echeverría Bárbara Grace",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" }
                ]
            },
            {
                id: "25",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" }
                ]
            },
            {
                id: "26",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" }
                ]
            },
            {
                id: "27",
                cupos: 40,
                profesor: "Gárate Moya Yuri Marcelo",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" }
                ]
            }
        ]
    },
    {
        sigla: "CCD008",
        nombre: "E. HERRAMIENTAS DIGITALES PARA PROFESIONALES DEL SIGLO XXI",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Mc-Guire Campos Pamela Etna",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Meza Honorato Leopoldo Jorge",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Bravo Crisóstomo Daniel",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            },
            {
                id: "4",
                cupos: 40,
                profesor: "Correa Rojas Rodrigo",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            },
            {
                id: "5",
                cupos: 40,
                profesor: "Correa Rojas Rodrigo",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            },
            {
                id: "6",
                cupos: 40,
                profesor: "Bravo Crisóstomo Daniel",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" }
                ]
            },
            {
                id: "7",
                cupos: 40,
                profesor: "Henríquez Oyarzo Víctor Andrés",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A33" }
                ]
            },
            {
                id: "8",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" }
                ]
            },
            {
                id: "9",
                cupos: 40,
                profesor: "Henríquez Oyarzo Víctor Andrés",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            },
            {
                id: "10",
                cupos: 40,
                profesor: "Daza López Elizabeth de las Merced",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" }
                ]
            },
            {
                id: "11",
                cupos: 40,
                profesor: "Daza López Elizabeth de las Merced",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" }
                ]
            },
            {
                id: "12",
                cupos: 40,
                profesor: "Meza Honorato Eduardo Alberto",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" }
                ]
            },
            {
                id: "13",
                cupos: 40,
                profesor: "Umaña Altamirano María José",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" }
                ]
            },
            {
                id: "14",
                cupos: 40,
                profesor: "Meza Honorato Eduardo Alberto",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LP2" }
                ]
            }
        ]
    },
    {
        sigla: "CCD014",
        nombre: "E. LÓGICA Y RAZONAMIENTO MATEMÁTICO PARA EL PENSAMIENTO CRÍTICO Y LA TOMA DE DECISIONES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Rivera Burgos Paola Andrea",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E70" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Suárez Díaz Lesly Camila",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Contreras de La Rosa Jaime Gilberto",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Gaete Montes Nora",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E70" }
                ]
            }
        ]
    },
    {
        sigla: "EHC014",
        nombre: "E. CIUDADANÍA, PARTICIPACIÓN Y REALIDAD SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            },
            {
                id: "2",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            }
        ]
    },
    {
        sigla: "EHC027",
        nombre: "E. ARTE, CULTURA Y POLÍTICA",
        secciones: [
            {
                id: "1",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            },
            {
                id: "2",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            }
        ]
    },
    {
        sigla: "EHC036",
        nombre: "E. DERECHOS HUMANOS Y GÉNERO",
        secciones: [
            {
                id: "1",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            },
            {
                id: "2",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            }
        ]
    },
    {
        sigla: "EHC037",
        nombre: "E. MEMORIAS, DEMOCRACIAS Y DERECHO HUMANOS. APROXIMACIONES INTERDISCIPLINARIAS",
        secciones: [
            {
                id: "1",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            },
            {
                id: "2",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            }
        ]
    },
    {
        sigla: "EHC040",
        nombre: "E. DIVERSIDAD, EQUIDAD E INCLUSIÓN EN CLAVE DE DERECHOS HUMANOS Y JUSTICIA SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            },
            {
                id: "2",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            }
        ]
    },
    {
        sigla: "EHC054",
        nombre: "E. ECONOMÍA CIRCULAR Y DESARROLLO SOSTENIBLE",
        secciones: [
            {
                id: "1",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            },
            {
                id: "2",
                cupos: 90,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "Autoinstruccional", sala: "Internet-ONL" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "Autoinstruccional", sala: "Internet-ONL" }
                ]
            }
        ]
    },
    {
        sigla: "EHI016",
        nombre: "E. CAMBIO CLIMÁTICO Y ECOLOGÍA INTEGRAL. APORTES PARA EL CUIDADO DE LA CASA COMÚN (CFG-PLAN B)",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Arce Abarca Ignacio Alejandro",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            },
            {
                id: "10",
                cupos: 40,
                profesor: "Campos Zambrano Annais",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E72" }
                ]
            },
            {
                id: "14",
                cupos: 40,
                profesor: "Zambra Álvarez Antonia",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E61" }
                ]
            },
            {
                id: "28",
                cupos: 40,
                profesor: "Arce Abarca Ignacio Alejandro",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" }
                ]
            },
            {
                id: "32",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" }
                ]
            }
        ]
    },
    {
        sigla: "EHI026",
        nombre: "E. MIGRACIÓN Y MOVILIDAD HUMANA: DERECHOS HUMANOS, JUSTICIA Y SOLIDARIDAD.",
        secciones: [
            {
                id: "5",
                cupos: 40,
                profesor: "Collazos Vargas Milena",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E51" }
                ]
            },
            {
                id: "11",
                cupos: 40,
                profesor: "Collazos Vargas Milena",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E61" }
                ]
            },
            {
                id: "17",
                cupos: 40,
                profesor: "Riquelme Galvez Oscar Alejandro",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            },
            {
                id: "26",
                cupos: 40,
                profesor: "Riquelme Galvez Oscar Alejandro",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" }
                ]
            },
            {
                id: "30",
                cupos: 40,
                profesor: "Riquelme Galvez Oscar Alejandro",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" }
                ]
            }
        ]
    },
    {
        sigla: "EHI029",
        nombre: "E. DESARROLLO HUMANO INTEGRAL. JÓVENES Y CULTURA",
        secciones: [
            {
                id: "4",
                cupos: 40,
                profesor: "Pavez Meneses Roberto Hernán",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            },
            {
                id: "8",
                cupos: 40,
                profesor: "Garlick Plaza Evelyn Elsa",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            },
            {
                id: "9",
                cupos: 40,
                profesor: "Pavez Meneses Roberto Hernán",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E70" }
                ]
            },
            {
                id: "15",
                cupos: 40,
                profesor: "Garlick Plaza Evelyn Elsa",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            }
        ]
    },
    {
        sigla: "EHI037",
        nombre: "E. PENSAMIENTO SOCIAL EN LOS CONTEXTOS ACTUALES.",
        secciones: [
            {
                id: "13",
                cupos: 40,
                profesor: "Valdés Norambuena Cristian Milko",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E51" }
                ]
            },
            {
                id: "24",
                cupos: 40,
                profesor: "Lasserre Jarpa Martín Eduardo",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" }
                ]
            },
            {
                id: "29",
                cupos: 40,
                profesor: "Lasserre Jarpa Martín Eduardo",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" }
                ]
            }
        ]
    },
    {
        sigla: "EHI039",
        nombre: "E. BUENOS TRATOS Y CONSTRUCCIÓN DE AMBIENTES SANOS.",
        secciones: [
            {
                id: "6",
                cupos: 40,
                profesor: "de La Ravanal Gómez Martín Alonso",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E61" }
                ]
            },
            {
                id: "12",
                cupos: 40,
                profesor: "Vidal Rojas Jesus",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            },
            {
                id: "16",
                cupos: 40,
                profesor: "de La Ravanal Gómez Martín Alonso",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            },
            {
                id: "25",
                cupos: 40,
                profesor: "Vidal Rojas Jesus",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" }
                ]
            },
            {
                id: "31",
                cupos: 40,
                profesor: "Vidal Rojas Jesus",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" }
                ]
            }
        ]
    },
    {
        sigla: "EHI053",
        nombre: "E. HUMANIZACIÓN Y BIENESTAR: CIUDADANOS ÍNTEGROS",
        secciones: [
            {
                id: "27",
                cupos: 40,
                profesor: "Espinoza Villarroel Felipe",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" }
                ]
            },
            {
                id: "33",
                cupos: 40,
                profesor: "Espinoza Villarroel Felipe",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" }
                ]
            }
        ]
    },
    {
        sigla: "EHI054",
        nombre: "E. ECOSISTEMA VALDOCCO",
        secciones: [
            {
                id: "3",
                cupos: 40,
                profesor: "Fatigante Santomauro Favio",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D10" }
                ]
            }
        ]
    },
    {
        sigla: "EHI056",
        nombre: "E. PERSONA HUMANA E INTELIGENCIA ARTIFICIAL",
        secciones: [
            {
                id: "7",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PFI-CURSOS DE FORMACIÓN GENERAL",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            }
        ]
    },
    {
        sigla: "END101",
        nombre: "ANATOMÍA APLICADA AL DEPORTE Y EL ENTRENAMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Diaz . Maria Teresa",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LS3" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" }
                ]
            }
        ]
    },
    {
        sigla: "END102",
        nombre: "ACTIVIDADES OUTDOOR ENTRENAMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Guzmán Araya José Luis",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Guzmán Araya José Luis",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" }
                ]
            }
        ]
    },
    {
        sigla: "END103",
        nombre: "BASES DE UNA APTITUD Y CONDICIÓN FÍSICA SALUDABLE",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Pérez Suárez Yury Exequiel",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" }
                ]
            }
        ]
    },
    {
        sigla: "END104",
        nombre: "DESARROLLO Y MOTRICIDAD HUMANA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Flores Valenzuela Carlos Felipe",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" }
                ]
            }
        ]
    },
    {
        sigla: "END105",
        nombre: "FUNDAMENTOS DIDÁCTICOS DE LOS DEPORTES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Burgos Fuster Marcos Omar",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" }
                ]
            }
        ]
    },
    {
        sigla: "END301",
        nombre: "BIOMECÁNICA APLICADA AL DEPORTE Y EL ENTRENAMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" }
                ]
            }
        ]
    },
    {
        sigla: "END302",
        nombre: "ENTRENAMIENTO EN DEPORTES COLECTIVO II (HANDBOL)",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" }
                ]
            }
        ]
    },
    {
        sigla: "END303",
        nombre: "ÉTICA PROFESIONAL Y DEPORTIVA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Guíñez Gutiérrez Carla María Alejandra",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" }
                ]
            }
        ]
    },
    {
        sigla: "END304",
        nombre: "INGLÉS INSTRUMENTAL DEPORTIVO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" }
                ]
            }
        ]
    },
    {
        sigla: "END305",
        nombre: "DEPORTES INDIVIDUALES I (ATLETISMO)",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Mellado Suazo Ana María",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-PLC" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Mellado Suazo Ana María",
                carrera: "311-ENTRENADOR DEPORTIVO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" }
                ]
            }
        ]
    },
    {
        sigla: "EPC001",
        nombre: "TRANSFORMACIONES SOCIOCULTURALES EN EL ESPACIO EDUCATIVO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Cayulef Ojeda Claudia del Pilar",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Bustos Reyes Carlos Antonio;Guíñez Gutiérrez Carla María Alejandra",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Viernes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            }
        ]
    },
    {
        sigla: "EPC007",
        nombre: "APRENDIZAJE Y DESARROLLO DEL PENSAMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Urzúa Vergara Silvia Patricia",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Papic Domínguez Gabriela Katia",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I01" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Papic Domínguez Gabriela Katia",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I08" }
                ]
            },
            {
                id: "4",
                cupos: 40,
                profesor: "Castro Camousseight Michelle Helene",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E72" }
                ]
            },
            {
                id: "5",
                cupos: 40,
                profesor: "Castro Camousseight Michelle Helene",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E82" }
                ]
            },
            {
                id: "6",
                cupos: 40,
                profesor: "Papic Domínguez Gabriela Katia",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            },
            {
                id: "7",
                cupos: 40,
                profesor: "Muñoz Villa María Loreto",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            },
            {
                id: "8",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" }
                ]
            }
        ]
    },
    {
        sigla: "EPC008",
        nombre: "INVESTIGACION EDUCATIVA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Papic Domínguez Gabriela Katia",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B22" }
                ]
            }
        ]
    },
    {
        sigla: "EPC012",
        nombre: "TEORÍA Y DESARROLLO DEL CURRÍCULUM",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Cañón Moreno Ángela Alejandra",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Cárcamo . Sandra",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            },
            {
                id: "4",
                cupos: 40,
                profesor: "Carvajal Polanco Isabel Carolina",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            },
            {
                id: "5",
                cupos: 40,
                profesor: "Carvajal Polanco Isabel Carolina",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Viernes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            },
            {
                id: "6",
                cupos: 40,
                profesor: "Bobadilla Retamales Claudio Laurencio",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            },
            {
                id: "7",
                cupos: 40,
                profesor: "Miranda Yañez Hugo Alberto",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" }
                ]
            }
        ]
    },
    {
        sigla: "EPC013",
        nombre: "DISEÑO DEL APRENDIZAJE EN AULAS INCLUSIVAS",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Viernes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Mora Morales Monserrat",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Mora Morales Monserrat",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E80" }
                ]
            }
        ]
    },
    {
        sigla: "EPC014",
        nombre: "EVALUACIÓN COMO APRENDIZAJE",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Brunaud Vega Víctor",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Sepulveda Silva Segundo Edgardo",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            },
            {
                id: "4",
                cupos: 40,
                profesor: "Sepulveda Silva Segundo Edgardo",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B20" }
                ]
            },
            {
                id: "5",
                cupos: 40,
                profesor: "Jara Illanes Enriqueta del Carmen",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E61" }
                ]
            },
            {
                id: "6",
                cupos: 40,
                profesor: "Silva Contreras Macarena",
                carrera: "PCE-PLAN COMÚN EDUCACIÓN",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            },
            {
                id: "7",
                cupos: 40,
                profesor: "Bobadilla Retamales Claudio Laurencio",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E60" }
                ]
            }
        ]
    },
    {
        sigla: "EPC015",
        nombre: "ÉTICA Y PROFESIÓN DOCENTE",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Osorio Riveros Hugo",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            }
        ]
    },
    {
        sigla: "EPC016",
        nombre: "METODOLOGÍA DE LA INVESTIGACIÓN EDUCATIVA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Maureira Cabrera Oscar Julio",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-A33" }
                ]
            }
        ]
    },
    {
        sigla: "EPCM03",
        nombre: "LA LABOR DOCENTE EN LA SOCIEDAD DIGITAL",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Mc-Guire Campos Pamela Etna",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Henríquez Oyarzo Víctor Andrés",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            },
            {
                id: "4",
                cupos: 40,
                profesor: "Henríquez Oyarzo Víctor Andrés",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            },
            {
                id: "5",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" }
                ]
            },
            {
                id: "6",
                cupos: 3,
                profesor: "Sin asignar",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-A31" }
                ]
            }
        ]
    },
    {
        sigla: "ICC101",
        nombre: "ÁLGEBRA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Rosales Saenz José Alberto",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            }
        ]
    },
    {
        sigla: "ICC102",
        nombre: "INTRODUCCIÓN A LAS CIENCIAS DE LA INGENIERÍA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Grossi . Mauro",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Cofré León Cristián Johan",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Grossi . Mauro",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            }
        ]
    },
    {
        sigla: "ICC103",
        nombre: "INTRODUCCIÓN A LA FÍSICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Vega Solari Felipe",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T1B" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Abarca Bahamondes Pedro Antonio",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T1B" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Vega Solari Felipe",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T1B" }
                ]
            }
        ]
    },
    {
        sigla: "ICC104",
        nombre: "ARQUITECTURA DE COMPUTADORES",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Bravo Uribe Carlos Andrés",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            },
            {
                id: "3",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            }
        ]
    },
    {
        sigla: "ICC105",
        nombre: "HERRAMIENTAS TECNOLÓGICAS PARA LA INGENIERÍA",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Martínez Morales Juan Manuel",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-T22-A" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Salinas Casas Daniela Alejandra",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-T22-A" }
                ]
            },
            {
                id: "3",
                cupos: 35,
                profesor: "Martínez Morales Juan Manuel",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-T22-A" }
                ]
            }
        ]
    },
    {
        sigla: "ICC301",
        nombre: "CÁLCULO II",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Rivera Burgos Paola Andrea",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-B21-A" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-D27-A" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Henríquez Sapunar Anita Katica",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E72-A" }
                ]
            }
        ]
    },
    {
        sigla: "ICC302",
        nombre: "PROGRAMACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Pino Gaete Enrique Javier",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "AYUDANTÍA", sala: "Casa Central-T42-A" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Salinas Casas Daniela Alejandra",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "AYUDANTÍA", sala: "Casa Central-T42-A" }
                ]
            },
            {
                id: "3",
                cupos: 30,
                profesor: "Salinas Casas Daniela Alejandra",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-T42-A" }
                ]
            }
        ]
    },
    {
        sigla: "ICC303",
        nombre: "ELECTRICIDAD Y MAGNETISMO",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Cerda Villaseca Daniel Andrés",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T1A" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Vega Solari Felipe",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T1A" }
                ]
            }
        ]
    },
    {
        sigla: "ICC304",
        nombre: "REDES DE COMPUTADORES",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Bravo Uribe Carlos Andrés",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            },
            {
                id: "3",
                cupos: 30,
                profesor: "Bravo Uribe Carlos Andrés",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            }
        ]
    },
    {
        sigla: "ICC305",
        nombre: "TALLER DE BASE DE DATOS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Correa Pimentel César Enrique",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T42" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Salgado Rozas Patricio Hernán",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" }
                ]
            },
            {
                id: "3",
                cupos: 30,
                profesor: "Salgado Rozas Patricio Hernán",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" }
                ]
            }
        ]
    },
    {
        sigla: "ICC501",
        nombre: "PROBABILIDAD Y ESTADÍSTICA",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Márquez Blanc María Graciela",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3A" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Henríquez Sapunar Anita Katica",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "TOCORNAL-T3A" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3A" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            }
        ]
    },
    {
        sigla: "ICC502",
        nombre: "SISTEMAS OPERATIVOS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Valenzuela Arriagada Jaime Alfonso",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            }
        ]
    },
    {
        sigla: "ICC503",
        nombre: "AUTOMATIZACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Pesántez Alvarado Álvaro Daniel",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            }
        ]
    },
    {
        sigla: "ICC504",
        nombre: "DESARROLLO WEB",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            }
        ]
    },
    {
        sigla: "ICC505",
        nombre: "COMUNICACIÓN ORAL Y ESCRITA EN INGENIERÍA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Reinoso Canelo Sara Herminia",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Dueñas Santander Claudia Marcela",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            }
        ]
    },
    {
        sigla: "ICC701",
        nombre: "INVESTIGACIÓN DE OPERACIONES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Henríquez Sapunar Anita Katica",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            }
        ]
    },
    {
        sigla: "ICC702",
        nombre: "DESARROLLO DE APLICACIONES MÓVILES I",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Pino Gaete Enrique Javier",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            }
        ]
    },
    {
        sigla: "ICC703",
        nombre: "ESTÁNDARES Y LEGISLACIÓN DEL DERECHO INFORMÁTICO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Alvarez Undurraga Gabriel",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Bautista Paredes Miguel Angel",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            }
        ]
    },
    {
        sigla: "ICC704",
        nombre: "CIBERSEGURIDAD",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Valenzuela Arriagada Jaime Alfonso",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            }
        ]
    },
    {
        sigla: "ICC705",
        nombre: "INGLÉS II",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "San Martín Días Claudia Paz",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Zuta Castillo Verenice de los Ángeles",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            }
        ]
    },
    {
        sigla: "ICC706",
        nombre: "ADMINISTRACIÓN DE EMPRESAS",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Muñoz Villalobos Álvaro Orlando",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sanhueza Muñoz Germán Oliver",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D10" }
                ]
            }
        ]
    },
    {
        sigla: "ICC902",
        nombre: "DESARROLLO DE VIDEOJUEGOS",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Mellado Hernández Matías Andrés",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            }
        ]
    },
    {
        sigla: "ICC903",
        nombre: "INNOVACIÓN Y EMPRENDIMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            }
        ]
    },
    {
        sigla: "ICC904",
        nombre: "INTELIGENCIA DISTRIBUIDA",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Lopez Nunez Julio Cesar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            }
        ]
    },
    {
        sigla: "ICC905",
        nombre: "INGLÉS IV",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "San Martín Días Claudia Paz",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" }
                ]
            }
        ]
    },
    {
        sigla: "ICC906",
        nombre: "CONTABILIDAD Y COSTOS",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D35" }
                ]
            }
        ]
    },
    {
        sigla: "ICG101",
        nombre: "ÁLGEBRA I",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Gaete Montes Nora",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-B20-A" }
                ]
            }
        ]
    },
    {
        sigla: "ICG102",
        nombre: "CONTABILIDAD PARA EL CONTROL DE GESTIÓN I",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Vilches Troncoso Martin Ricardo",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" }
                ]
            }
        ]
    },
    {
        sigla: "ICG103",
        nombre: "GESTIÓN Y EMPRESAS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Stuardo Tapia Cristian Ignacio",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            }
        ]
    },
    {
        sigla: "ICG104",
        nombre: "ECONOMÍA PARA LA GESTIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Perez Barria Edison",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            }
        ]
    },
    {
        sigla: "ICG105",
        nombre: "TECNOLOGÍA Y APLICACIONES PARA LA GESTIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Correa Pimentel César Enrique",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            }
        ]
    },
    {
        sigla: "ICG301",
        nombre: "CÁLCULO II",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Gaete Montes Nora",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-B20-A" }
                ]
            }
        ]
    },
    {
        sigla: "ICG302",
        nombre: "CONTABILIDAD PARA EL CONTROL DE GESTIÓN III",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Klarian Valdivia Miguel Alberto",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "ICG303",
        nombre: "MARKETING E INNOVACIÓN PARA LOS NEGOCIOS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Elizondo Arenas Mario Alberto",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" }
                ]
            }
        ]
    },
    {
        sigla: "ICG304",
        nombre: "MACROECONOMÍA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Perez Barria Edison",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "San Isidro-I06-A" }
                ]
            }
        ]
    },
    {
        sigla: "ICG305",
        nombre: "TECNOLOGÍA DE SEGURIDA I",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Valenzuela Arriagada Jaime Alfonso",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" }
                ]
            }
        ]
    },
    {
        sigla: "ICG501",
        nombre: "DIRECCIÓN Y PLANIFICACIÓN ESTRATÉGICA EMPRESARIAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Riveros Sudy Jorge Alejandro",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E40" }
                ]
            }
        ]
    },
    {
        sigla: "ICG502",
        nombre: "COSTOS PARA LA TOMA DE DECISIONES",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "ICG503",
        nombre: "ESTADÍSTICA APLICADA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Amon Jadue Alberto Antonio",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3A" }
                ]
            }
        ]
    },
    {
        sigla: "ICG505",
        nombre: "PRÁCTICA INTERMEDIA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Stuardo Tapia Cristian Ignacio",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" }
                ]
            }
        ]
    },
    {
        sigla: "ICG701",
        nombre: "INGLÉS I",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Barrios Fuentes Eliana del Carmen",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" }
                ]
            }
        ]
    },
    {
        sigla: "ICG702",
        nombre: "OPERACIONES EN CONTROL DE GESTIÓN",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "TOCORNAL-T3A" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            }
        ]
    },
    {
        sigla: "ICG703",
        nombre: "SISTEMAS DE CONTROL DE GESTIÓN",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Stuardo Tapia Cristian Ignacio",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" }
                ]
            }
        ]
    },
    {
        sigla: "ICG704",
        nombre: "ARQUITECTURA DE SISTEMAS",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Canelón Osal Rodolfo Antonio",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "ICG705",
        nombre: "NORMATIVA TRIBUTARIA II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Aicon Bahamonde Jose Marcelino",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            }
        ]
    },
    {
        sigla: "ICG901",
        nombre: "INGLÉS III",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Barrios Fuentes Eliana del Carmen",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "ICG902",
        nombre: "DEFENSA ACTIVA Y CIBERINTELIGENCIA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "ICG903",
        nombre: "INNOVACIÓN Y EMPRENDIMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Moreno Zea Maria Elena",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "ICG904",
        nombre: "CONTINUIDAD OPERATIVA EMPRESARIAL",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            }
        ]
    },
    {
        sigla: "ICG905",
        nombre: "NEGOCIACIÓN Y MANEJO DE CONFLICTOS",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Castro Jara Mauricio",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "ICI101",
        nombre: "ÁLGEBRA I",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Contreras de La Rosa Jaime Gilberto",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Rivera Burgos Paola Andrea",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            },
            {
                id: "3",
                cupos: 35,
                profesor: "Rosales Saenz José Alberto",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            }
        ]
    },
    {
        sigla: "ICI102",
        nombre: "FUNDAMENTOS DE LA QUÍMICA",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Cardenas Muñoz Sergio Patricio",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T1A" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Aranda Alba María Elena",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            },
            {
                id: "3",
                cupos: 35,
                profesor: "Aranda Alba María Elena",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T1B" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T1B" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T1B" }
                ]
            }
        ]
    },
    {
        sigla: "ICI103",
        nombre: "INTRODUCCIÓN A LA FÍSICA",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T1A" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T1A" }
                ]
            },
            {
                id: "3",
                cupos: 35,
                profesor: "Vega Solari Felipe",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T1A" }
                ]
            }
        ]
    },
    {
        sigla: "ICI104",
        nombre: "HERRAMIENTAS COMPUTACIONALES",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Martínez Morales Juan Manuel",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            },
            {
                id: "3",
                cupos: 35,
                profesor: "Nieto Gutiérrez Magdalena Agustina",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            }
        ]
    },
    {
        sigla: "ICI105",
        nombre: "INGLÉS I",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Cruz Naranjo María Alejandra",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D33" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "San Martín Días Claudia Paz",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E80" }
                ]
            },
            {
                id: "3",
                cupos: 35,
                profesor: "Zuta Castillo Verenice de los Ángeles",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            }
        ]
    },
    {
        sigla: "ICI301",
        nombre: "PROBABILIDAD Y ESTADÍSTICA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Márquez Blanc María Graciela",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Smith Uldall Jerome Peter Franklyn",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            }
        ]
    },
    {
        sigla: "ICI302",
        nombre: "CÁLCULO II",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Rosales Saenz José Alberto",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-D35-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Rivera Burgos Paola Andrea",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E72-A" }
                ]
            }
        ]
    },
    {
        sigla: "ICI303",
        nombre: "ELECTRICIDAD Y MAGNETISMO",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Cerda Villaseca Daniel Andrés",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T1B" }
                ]
            }
        ]
    },
    {
        sigla: "ICI304",
        nombre: "BASES DE DATOS E INFORMACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Barrios Rivero Irisysleyer del Pilar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T42" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Nieto Gutiérrez Magdalena Agustina",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T42" }
                ]
            },
            {
                id: "3",
                cupos: 25,
                profesor: "Barrios Rivero Irisysleyer del Pilar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T42" }
                ]
            }
        ]
    },
    {
        sigla: "ICI305",
        nombre: "INGLÉS III",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Cruz Naranjo María Alejandra",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D25" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Contreras Briones Yuri",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B30" }
                ]
            }
        ]
    },
    {
        sigla: "ICI501",
        nombre: "INVESTIGACIÓN DE OPERACIONES",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Canelón Osal Rodolfo Antonio",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D25" }
                ]
            }
        ]
    },
    {
        sigla: "ICI502",
        nombre: "MODELOS ESTOCÁSTICOS",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T1B" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-T1B" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            }
        ]
    },
    {
        sigla: "ICI503",
        nombre: "MECÁNICA DE FLUÍDOS Y MATERIALES",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T1A" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T1B" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Abarca Bahamondes Pedro Antonio",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T1B" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T1B" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T1A" }
                ]
            }
        ]
    },
    {
        sigla: "ICI504",
        nombre: "ADMINISTRACIÓN DE BASE DE DATOS",
        secciones: [
            {
                id: "1",
                cupos: 32,
                profesor: "Salgado Rozas Patricio Hernán",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            }
        ]
    },
    {
        sigla: "ICI505",
        nombre: "COMUNICACIÓN ORAL Y ESCRITA PARA LA INGENIERÍA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Dueñas Santander Claudia Marcela",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            }
        ]
    },
    {
        sigla: "ICI702",
        nombre: "MICROECONOMÍA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Ayala Duarte José",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            }
        ]
    },
    {
        sigla: "ICI703",
        nombre: "GESTIÓN DE OPERACIONES INDUSTRIALES",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "ICI704",
        nombre: "MARKETING",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Elizondo Arenas Mario Alberto",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            }
        ]
    },
    {
        sigla: "ICI705",
        nombre: "CONTABILIDAD, COSTOS Y PRESUPUESTO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Venegas Romero Patricio",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            }
        ]
    },
    {
        sigla: "ICI706",
        nombre: "SISTEMAS DE INFORMACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Nieto Gutiérrez Magdalena Agustina",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            }
        ]
    },
    {
        sigla: "ICI902",
        nombre: "COMPLIANCE & ACCOUNTABILITY",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Alvarez Undurraga Gabriel",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B30" }
                ]
            }
        ]
    },
    {
        sigla: "ICI903",
        nombre: "GESTIÓN DE CALIDAD",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Aranda Alba María Elena",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D22" }
                ]
            }
        ]
    },
    {
        sigla: "ICI904",
        nombre: "CIENCIA DE DATOS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            }
        ]
    },
    {
        sigla: "ICI905",
        nombre: "LIDERAZGO PARA LA GESTIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Castro Jara Mauricio",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            }
        ]
    },
    {
        sigla: "ICI906",
        nombre: "FORMULACIÓN Y EVALUACIÓN PRIVADA DE PROYECTOS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Rodríguez Acevedo Alicia del Pilar",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "TOCORNAL-T3B" }
                ]
            }
        ]
    },
    {
        sigla: "NYD101",
        nombre: "QUÍMICA GENERAL Y ORGÁNICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" }
                ]
            }
        ]
    },
    {
        sigla: "NYD102",
        nombre: "INTRODUCCIÓN A LA NUTRICIÓN Y DIETÉTICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Silva Ocampo Paulo Alejandro;Moya Tillería Jessica Alejandra",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LF3" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" }
                ]
            }
        ]
    },
    {
        sigla: "NYD103",
        nombre: "ANTROPOLOGÍA Y ALIMENTACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Moya Tillería Jessica Alejandra",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LC4" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LC4" }
                ]
            }
        ]
    },
    {
        sigla: "NYD104",
        nombre: "BIOLOGÍA CELULAR Y MOLECULAR",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LD4" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LD4" }
                ]
            }
        ]
    },
    {
        sigla: "NYD105",
        nombre: "RAZONAMIENTO MATEMÁTICO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Avila Vivero Ricardo Andres",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LA4" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" }
                ]
            }
        ]
    },
    {
        sigla: "NYD301",
        nombre: "NUTRICIÓN BÁSICA",
        secciones: [
            {
                id: "2",
                cupos: 20,
                profesor: "Silva Ocampo Paulo Alejandro;Moya Tillería Jessica Alejandra",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LN1" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LN1" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LN1" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LN1" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LN1" }
                ]
            }
        ]
    },
    {
        sigla: "NYD302",
        nombre: "FISIOPATOLOGÍA APLICADA A LA NUTRICIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LA2" }
                ]
            }
        ]
    },
    {
        sigla: "NYD303",
        nombre: "PROMOCIÓN Y EDUCACIÓN EN SALUD",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Moya Tillería Jessica Alejandra",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD1" }
                ]
            }
        ]
    },
    {
        sigla: "NYD304",
        nombre: "HIGIENE E INOCUIDAD EN ALIMENTOS",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Moya Tillería Jessica Alejandra",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD0" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" }
                ]
            }
        ]
    },
    {
        sigla: "NYD305",
        nombre: "BIOESTADÍSTICA Y ANÁLISIS DE DATOS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "431-NUTRICIÓN Y DIETÉTICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LP2" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LP2" }
                ]
            }
        ]
    },
    {
        sigla: "OCA018",
        nombre: "O. IMPUESTO GLOBAL COMPLEMENTARIO (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Aicon Bahamonde Jose Marcelino",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            }
        ]
    },
    {
        sigla: "OCA020",
        nombre: "O. CONTROL DE RENTAS EMPRESARIALES PARA LA TOMA DE DECISIONES",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Olivares Brito César Andrés",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E51" }
                ]
            }
        ]
    },
    {
        sigla: "OCC003",
        nombre: "O. ECONOMÍA CIRCULAR",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 17,
                profesor: "Moreno Zea Maria Elena",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E63" }
                ]
            }
        ]
    },
    {
        sigla: "OCC004",
        nombre: "O. SEGURIDAD INFORMÁTICA",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 17,
                profesor: "Rubio Zuñiga Guillermo Orlando",
                carrera: "771-INGENIERÍA CIVIL EN COMPUTACIÓN E INFORMÁTICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-T41" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-T41" }
                ]
            }
        ]
    },
    {
        sigla: "OCG003",
        nombre: "O. PYTHON PARA EL CONTROL DE GESTIÓN",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Correa Pimentel César Enrique",
                carrera: "861-INGENIERÍA EN CONTROL DE GESTIÓN (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            }
        ]
    },
    {
        sigla: "OCI001",
        nombre: "O. PYTHON",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Correa Pimentel César Enrique",
                carrera: "851-INGENIERÍA CIVIL INDUSTRIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-T42" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-T42" }
                ]
            }
        ]
    },
    {
        sigla: "OEF124",
        nombre: "O. NUEVAS TENDENCIAS EN EL ENTRENAMIENTO DEPORTIVO (SRR)",
        optativo: true,
        secciones: [
            {
                id: "2",
                cupos: 25,
                profesor: "Villaseca Vicuña Rodrigo Hernán",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" }
                ]
            }
        ]
    },
    {
        sigla: "OEF127",
        nombre: "O. MOTRICIDAD EXPRESIÓN CORPORAL Y RITMO PARA ADULTOS MAYORES (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Pérez Suárez Yury Exequiel",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" }
                ]
            }
        ]
    },
    {
        sigla: "OEF130",
        nombre: "O. DIRECCIÓN TÉCNICA DEPORTIVA",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Rodriguez Muelas Luis Abdon",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" }
                ]
            }
        ]
    },
    {
        sigla: "OFA031",
        nombre: "O. HABILIDADES TERAPEUTICAS INTERPERSONALES (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" }
                ]
            }
        ]
    },
    {
        sigla: "OFA038",
        nombre: "O. AUTOCUIDADO, EMPATÍA Y LENGUAJES ARTÍSTICO EN FONOAUDIOLOGÍA",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" }
                ]
            }
        ]
    },
    {
        sigla: "OPA001",
        nombre: "O. ANÁLISIS Y ENSEÑANZA DE LAS ARTES INTEGRADAS",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Silva Flores Viviana",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I06" }
                ]
            }
        ]
    },
    {
        sigla: "OPA003",
        nombre: "O. AULA INCLUSIVA Y DISCAPACIDAD EN EDUCACIÓN ARTÍSTICA",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "León Sánchez Francisca",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I07" }
                ]
            }
        ]
    },
    {
        sigla: "OPB081",
        nombre: "O. BASES PARA UNA EDUCACIÓN NO SEXISTA. LA EASI COMO HERRAMIENTA PREVENTIVA",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Paiva Espinoza Tatiana",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            },
            {
                id: "2",
                cupos: 3,
                profesor: "Collazos Vargas Milena",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B22" }
                ]
            }
        ]
    },
    {
        sigla: "OPC093",
        nombre: "O. CUENTACUENTOS AVANZADO: NARRACIÓN ORAL Y FORMACIÓN DOCENTE",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Arevalo Vargas Gabriela",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D22" }
                ]
            }
        ]
    },
    {
        sigla: "OPC094",
        nombre: "O. DE ANTROPÓFAGOS Y CANIBALES: CULTURAS Y LITERATURAS COMPARADAS EN BRASIL Y EL CARIBE",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Romero Pérez Juvenal Enrique",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I11" }
                ]
            }
        ]
    },
    {
        sigla: "OPD084",
        nombre: "O. ESTRATEGIAS Y RECURSOS DE PROCEDENCIA MUSICAL PARA LA DIVERSIDAD EDUCATIVA (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Contreras Rodriguez Egidio Levi",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            }
        ]
    },
    {
        sigla: "OPD085",
        nombre: "O. MANEJO CONDUCTUAL Y PREVENCIÓN DE CRISIS (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Cortés Quezada Miriam Elizabeth",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D22" }
                ]
            }
        ]
    },
    {
        sigla: "OPE009",
        nombre: "O. FITOTERAPIA (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Leiva Duarte Valeska Carolina",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" }
                ]
            }
        ]
    },
    {
        sigla: "OPE010",
        nombre: "O. JARDINERÍA TERAPÉUTICA (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Leiva Duarte Valeska Carolina",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" }
                ]
            }
        ]
    },
    {
        sigla: "OPE013",
        nombre: "O. CLOWN COMO HERRAMIENTA TERAPÉUTICA",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Jaramillo Caro Monica",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" }
                ]
            }
        ]
    },
    {
        sigla: "OPE015",
        nombre: "O. HUMANIZACIÓN DE LA ATENCIÓN EN SALUD (INTERPROFESIONAL)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "König Sergio Alberto",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" }
                ]
            }
        ]
    },
    {
        sigla: "OPF065",
        nombre: "O. MARX Y SU RECEPCIÓN CONTEMPORÁNEA: MÉTODO, ESPACIO Y CAPITAL",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Vargas Muñoz Roberto Andrés",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E80" }
                ]
            }
        ]
    },
    {
        sigla: "OPH081",
        nombre: "O. ORIENTACIÓN EDUCACIONAL (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Padilla Gormaz Catalina Antonieta",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            }
        ]
    },
    {
        sigla: "OPI058",
        nombre: "O. GESTIÓN DE AULA POSITIVA Y RESOLUCIÓN DE CONFLICTO",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Mercado Villaronga Sebastián Mario",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            }
        ]
    },
    {
        sigla: "OPK063",
        nombre: "O. FITOTERAPIA (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" }
                ]
            }
        ]
    },
    {
        sigla: "OPK071",
        nombre: "O. GERONTOLOGÍA PARA KINESIOLOGÍA (SRR)",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" }
                ]
            }
        ]
    },
    {
        sigla: "OPK074",
        nombre: "O. INCLUSIÓN ESCOLAR Y PARTICIPACIÓN SOCIAL DE PERSONAS CON DISCAPACIDAD Y NEURODIVERSIDAD",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" }
                ]
            }
        ]
    },
    {
        sigla: "OPK075",
        nombre: "O. KINESIOLOGÍA CARDIORRESPIRATORIA INFANTIL Y URGENCIA PEDIÁTRICA",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" }
                ]
            }
        ]
    },
    {
        sigla: "OPM037",
        nombre: "O. TECNOLOGÍAS TRIDIMENSIONALES Y REALIDAD VIRTUAL",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D25" }
                ]
            }
        ]
    },
    {
        sigla: "OPP252",
        nombre: "O. EMOCIONES EN LA PRÁCTICA PSICOLÓGICA",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C01" }
                ]
            }
        ]
    },
    {
        sigla: "OPP258",
        nombre: "O. NIÑEZ Y ESPACIO SOCIAL: APROXIMACIONES TEÓRICO-PRÁCTICO DESDE LAS CIENCIAS SOCIALES",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Palma Flores Evelyn Geraldine",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I11" }
                ]
            }
        ]
    },
    {
        sigla: "OPP262",
        nombre: "O. INTERVENCIONES PSICOEDUCATIVAS EN LA ESCUELA: UN ANÁLISIS DESDE LAS TEORÍAS CRÍTICAS EN EDUCACIÓN",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Bórquez González Mabel de las Violetas",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" }
                ]
            }
        ]
    },
    {
        sigla: "OPS084",
        nombre: "O. HISTORIA DE LA SOCIOLOGÍA EN CHILE",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Flores González Matías",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "OPT230",
        nombre: "O. INTELIGENCIA DE NEGOCIOS",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Rodriguez Varas Luis Guillermo",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "OPT246",
        nombre: "O. PYTHON PARA LA GESTIÓN",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Salinas Casas Daniela Alejandra",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "TOCORNAL-T3A" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "TOCORNAL-T3A" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "OPT575",
        nombre: "O. ECONOMÍA CIRCULAR Y SOSTENIBILIDAD: UN NUEVO PARADIGMA PARA EL DESARROLLO PRODUCTIVO",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Negrete Zapata Karymy Andrea",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            }
        ]
    },
    {
        sigla: "OTS197",
        nombre: "O. PERITAJE SOCIAL",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Catalan Arias Solange",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            }
        ]
    },
    {
        sigla: "OTS202",
        nombre: "O. TRABAJO SOCIAL Y ANÁLISIS SOCIOTERRITORIAL: INTERVENCIÓN EN PROBLEMAS SOCIALES COMPLEJO",
        optativo: true,
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Carmona Bustamante Alexis Daniel",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I04" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I04" }
                ]
            }
        ]
    },
    {
        sigla: "PEM001",
        nombre: "SEMINARIO DE GRADO II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "PEM002",
        nombre: "PRÁCTICA PROFESIONAL II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "PEM101",
        nombre: "DESARROLLO DEL PENSAMIENTO NUMÉRICO Y ALGEBRAICO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "González Arriagada Juan Pablo",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E40-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM102",
        nombre: "DESARROLLO DEL PENSAMIENTO GEOMÉTRICO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Meza Pereira Gabriel Alejandro",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-D12-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM103",
        nombre: "DESARROLLO DEL PENSAMIENTO ANALÍTICO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Allendes Cerd Mauricio Alfredo",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "AYUDANTÍA", sala: "Casa Central-B20-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM104",
        nombre: "DESARROLLO DEL PENSAMIENTO ESTADÍSTICO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Iturrieta Serra Paz Alejandra",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            }
        ]
    },
    {
        sigla: "PEM301",
        nombre: "ÁLGEBRA LINEAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "González Arriagada Juan Pablo",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-B30-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM302",
        nombre: "GEOMETRÍA ANALÍTICA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Meza Pereira Gabriel Alejandro",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "AYUDANTÍA", sala: "Casa Central-B22-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM303",
        nombre: "CÁLCULO INTEGRAL EN UNA VARIABLE",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "González Arriagada Juan Pablo",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-D03-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM304",
        nombre: "HISTORIA Y EPISTEMOLOGÍA DE LAS MATEMÁTICAS",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Venegas Thayer María Alicia",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "PEM501",
        nombre: "ÁLGEBRA ABSTRACTA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Campos Cid Samuel Josue",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-B21-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM502",
        nombre: "DIDÁCTICA DE LA GEOMETRÍA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Aviles Henn Denisse Patricia",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            }
        ]
    },
    {
        sigla: "PEM503",
        nombre: "MODELOS PROBABILÍSTICOS DISCRETOS",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Iturrieta Serra Paz Alejandra",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-B21-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM504",
        nombre: "PROGRAMACIÓN Y ROBÓTICA EDUCATIVA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Astudillo Ugalde Jorge Antonio",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "PEM701",
        nombre: "EVALUACIÓN EN EDUCACIÓN MATEMÁTICA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Iturrieta Serra Paz Alejandra",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            }
        ]
    },
    {
        sigla: "PEM702",
        nombre: "DIDÁCTICA DE LOS SISTEMAS NUMÉRICOS",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Venegas Thayer María Alicia",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D35" }
                ]
            }
        ]
    },
    {
        sigla: "PEM703",
        nombre: "ESTADÍSTICA INFERENCIAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Figueroa Lopez Alvaro",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-A30-A" }
                ]
            }
        ]
    },
    {
        sigla: "PEM704",
        nombre: "PRÁCTICA INTERMEDIA II",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "del Valle Contreras Tamara Cecilia",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "PEM705",
        nombre: "PENSAMIENTO COMPUTACIONAL E INTERDISCIPLINARIEDAD",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Astudillo Ugalde Jorge Antonio",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "PEM901",
        nombre: "DESAFÍOS DEL PROFESORADO DE MATEMÁTICAS: LIDERAZGO Y CONVIVENCIA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Montalba Videla Vanessa Mercedes",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I04" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I04" }
                ]
            }
        ]
    },
    {
        sigla: "PEM902",
        nombre: "SEMINARIO DE GRADO I",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Venegas Thayer María Alicia",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B20" }
                ]
            }
        ]
    },
    {
        sigla: "PEM903",
        nombre: "DISEÑOS DIDÁCTICOS CON APOYO DE TECNOLOGÍAS EDUCATIVAS",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Salazar Cortez Elizabeth Paulina",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E63" }
                ]
            }
        ]
    },
    {
        sigla: "PEM904",
        nombre: "PRÁCTICA PROFESIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Aviles Henn Denisse Patricia",
                carrera: "381-PEDAGOGÍA EN MATEMÁTICAS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RAM108",
        nombre: "HISTORIA DE LA MÚSICA I",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Fuentes Gutiérrez Marcelo Daniel",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I04" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I04" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I04" }
                ]
            }
        ]
    },
    {
        sigla: "RAM109",
        nombre: "LECTURA Y ESCRITURA MUSICAL I",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Gonzalez Vilches Felipe Alejandro",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" }
                ]
            }
        ]
    },
    {
        sigla: "RAM110",
        nombre: "PIANO FUNCIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 9,
                profesor: "Solis Rodriguez Juan Francisco",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I05" }
                ]
            },
            {
                id: "2",
                cupos: 9,
                profesor: "Sin asignar",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I05" }
                ]
            }
        ]
    },
    {
        sigla: "RAM111",
        nombre: "TÉCNICA VOCAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Fuentes Gutiérrez Marcelo Daniel",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I06" }
                ]
            }
        ]
    },
    {
        sigla: "RAM112",
        nombre: "FLAUTA DULCE FUNCIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Sánchez Medioli Antonia María",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-AUD" }
                ]
            }
        ]
    },
    {
        sigla: "RAM308",
        nombre: "ARMONÍA TRADICIONAL",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sánchez Medioli Antonia María",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I05" }
                ]
            }
        ]
    },
    {
        sigla: "RAM309",
        nombre: "PIANO FUNCIONAL III",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Solis Rodriguez Juan Francisco",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I05" }
                ]
            }
        ]
    },
    {
        sigla: "RAM310",
        nombre: "DIRECCIÓN CORAL",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I06" }
                ]
            }
        ]
    },
    {
        sigla: "RAM311",
        nombre: "GUITARRA FUNCIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Vergara Yañez Luciano",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I11" }
                ]
            }
        ]
    },
    {
        sigla: "RAM403",
        nombre: "HISTORIA DE LA MÚSICA III",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Fuentes Gutiérrez Marcelo Daniel",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I12" }
                ]
            }
        ]
    },
    {
        sigla: "RAM510",
        nombre: "ARMONÍA Y ANÁLISIS DE LA MÚSICA POPULAR",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Gonzalez Vilches Felipe Alejandro",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I04" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I04" }
                ]
            }
        ]
    },
    {
        sigla: "RAM511",
        nombre: "INSTRUMENTO ARMÓNICO",
        secciones: [
            {
                id: "1",
                cupos: 9,
                profesor: "Solis Rodriguez Juan Francisco",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I05" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I05" }
                ]
            },
            {
                id: "2",
                cupos: 9,
                profesor: "Molina Torres Cristián",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I06" }
                ]
            }
        ]
    },
    {
        sigla: "RAM512",
        nombre: "TALLER DE MÚSICA LATINOAMERICANA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Fuentes Gutiérrez Marcelo Daniel",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" }
                ]
            }
        ]
    },
    {
        sigla: "RAM705",
        nombre: "DIDÁCTICA DE LA MÚSICA II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Gonzalez Vilches Felipe Alejandro",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I06" }
                ]
            }
        ]
    },
    {
        sigla: "RAM706",
        nombre: "PRÁCTICA DE CONJUNTO I",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Poblete Varas José Eugenio",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I04" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I04" }
                ]
            }
        ]
    },
    {
        sigla: "RAV105",
        nombre: "DIBUJO I",
        secciones: [
            {
                id: "1",
                cupos: 9,
                profesor: "Hernández Arroyo María Pilar",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I01" }
                ]
            },
            {
                id: "2",
                cupos: 9,
                profesor: "Sin asignar",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I01" }
                ]
            }
        ]
    },
    {
        sigla: "RAV106",
        nombre: "COLOR",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Silva Flores Viviana",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I2E" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I2E" }
                ]
            }
        ]
    },
    {
        sigla: "RAV108",
        nombre: "HISTORIA Y TEORÍA DEL ARTE I",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Vallejos Fabres Cristóbal Enrique",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I12" }
                ]
            }
        ]
    },
    {
        sigla: "RAV109",
        nombre: "COMPOSICIÓN Y ALFABETIZACIÓN VISUAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Donoso Pérez Mildred Sofía",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I2G" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I2G" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I2G" }
                ]
            }
        ]
    },
    {
        sigla: "RAV110",
        nombre: "VOLUMEN",
        secciones: [
            {
                id: "1",
                cupos: 9,
                profesor: "Hernandez . Marta",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I2E" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I2E" }
                ]
            },
            {
                id: "2",
                cupos: 9,
                profesor: "Sin asignar",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I2E" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I2E" }
                ]
            }
        ]
    },
    {
        sigla: "RAV310",
        nombre: "HISTORIA Y TEORÍA DEL ARTE III",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Vallejos Fabres Cristóbal Enrique",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I11" }
                ]
            }
        ]
    },
    {
        sigla: "RAV311",
        nombre: "FOTOGRAFÍA DIGITAL Y VIDEO",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Lazcano Ruiz Gabriela Estephania",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I2F" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I2F" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I2F" }
                ]
            }
        ]
    },
    {
        sigla: "RAV312",
        nombre: "DIBUJO III",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Hernández Arroyo María Pilar",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I01" }
                ]
            }
        ]
    },
    {
        sigla: "RAV313",
        nombre: "PINTURA II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Guzmán Quintana Antonio Eduardo",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I01" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I01" }
                ]
            }
        ]
    },
    {
        sigla: "RAV314",
        nombre: "ESCULTURA II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Ramírez Sanz Angela Cecilia",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I2E" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I2E" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I2E" }
                ]
            }
        ]
    },
    {
        sigla: "RAV506",
        nombre: "GRABADO II",
        secciones: [
            {
                id: "1",
                cupos: 9,
                profesor: "Godoy Valdebenito Paula",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I2G" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I2G" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I2G" }
                ]
            },
            {
                id: "2",
                cupos: 9,
                profesor: "Godoy Valdebenito Paula",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I2G" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I2G" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I2G" }
                ]
            }
        ]
    },
    {
        sigla: "RAV509",
        nombre: "ESPACIOS CULTURALES Y EDUCACIÓN ARTÍSTICA I",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Miranda Vasconcello Carla Patricia",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I11" }
                ]
            }
        ]
    },
    {
        sigla: "RAV510",
        nombre: "ARQUITECTURA Y DISEÑO",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Valderrama Vargas Miguel",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I2G" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I2G" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I2G" }
                ]
            }
        ]
    },
    {
        sigla: "RAV705",
        nombre: "DIDÁCTICA DE LAS ARTES VISUALES II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Donoso Pérez Mildred Sofía",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" }
                ]
            }
        ]
    },
    {
        sigla: "RAV706",
        nombre: "TALLER CREATIVO INTEGRAL II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Ramírez Sanz Angela Cecilia",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I2E" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I2E" }
                ]
            }
        ]
    },
    {
        sigla: "RCA001",
        nombre: "PRÁCTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Sin asignar",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RCA003",
        nombre: "ACTIVIDAD INTEGRADORA DE TITULACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Sin asignar",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            }
        ]
    },
    {
        sigla: "RCA102",
        nombre: "ADMINISTRACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Cornejo Zúñiga Guillermo Manuel",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            }
        ]
    },
    {
        sigla: "RCA103",
        nombre: "MATEMÁTICAS I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E82-A" }
                ]
            }
        ]
    },
    {
        sigla: "RCA107",
        nombre: "FUNDAMENTO PARA LA CONTABILIDAD",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Vilches Troncoso Martin Ricardo",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I11" }
                ]
            }
        ]
    },
    {
        sigla: "RCA108",
        nombre: "FUNDAMENTOS DE ECONOMÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Perez Barria Edison",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-AUD" }
                ]
            }
        ]
    },
    {
        sigla: "RCA109",
        nombre: "TALLER TECNÓLOGICO PARA FUNDAMENTOS PARA LA CONTABILIDAD",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Gomez Salvador Miguel Alberto",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" }
                ]
            }
        ]
    },
    {
        sigla: "RCA303",
        nombre: "MATEMÁTICAS FINANCIERAS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sanhueza Herrera Aliro Joel",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E70-A" }
                ]
            }
        ]
    },
    {
        sigla: "RCA304",
        nombre: "MACROECONOMÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Gutiérrez Rojas Cristian Gabriel Mauricio",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E72-A" }
                ]
            }
        ]
    },
    {
        sigla: "RCA307",
        nombre: "CONTABILIDAD INTERMEDIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Klarian Valdivia Miguel Alberto",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E70" }
                ]
            }
        ]
    },
    {
        sigla: "RCA308",
        nombre: "LEGISLACÓN LABORAL APLICADA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "San Martín Morales Pamela Antonieta",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            }
        ]
    },
    {
        sigla: "RCA309",
        nombre: "TALLER TECNOLÓGICO PARA LA CONTABILIDAD INTERMEDIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Gomez Salvador Miguel Alberto",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            }
        ]
    },
    {
        sigla: "RCA501",
        nombre: "GESTIÓN DE PERSONAS",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "San Martín Morales Pamela Antonieta",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RCA505",
        nombre: "PRACTICA INTERMEDIA",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Cornejo Zúñiga Guillermo Manuel",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" }
                ]
            }
        ]
    },
    {
        sigla: "RCA506",
        nombre: "ANALISIS Y CONTROL DE COSTOS",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Jerez Arrué Mabel Zingara",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "RCA507",
        nombre: "GESTION TRIBUTARIA IVA",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Olivares Brito César Andrés",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E70-A" }
                ]
            }
        ]
    },
    {
        sigla: "RCA508",
        nombre: "CONTABILIDAD APLICADA",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Klarian Valdivia Miguel Alberto",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RCA701",
        nombre: "INGLÉS II",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Barrios Fuentes Eliana del Carmen",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D33" }
                ]
            }
        ]
    },
    {
        sigla: "RCA703",
        nombre: "ÉTICA PARA AUDITORES",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Allende Saa Rolando Víctor",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            }
        ]
    },
    {
        sigla: "RCA704",
        nombre: "AUDITORÍA DE ESTADOS FINANCIEROS",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Klarian Valdivia Miguel Alberto",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-D22-A" }
                ]
            }
        ]
    },
    {
        sigla: "RCA707",
        nombre: "EMPRENDIMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Sin asignar",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            }
        ]
    },
    {
        sigla: "RCA803",
        nombre: "FINANZAS II",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Venegas Romero Patricio",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-C33-A" }
                ]
            }
        ]
    },
    {
        sigla: "RCA905",
        nombre: "AUDITORÍA INTERNA",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Bravo Arriagada Marcelo Gerardo",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-B30-A" }
                ]
            }
        ]
    },
    {
        sigla: "RCA906",
        nombre: "GESTION DE RIESGO Y GOBIERNO CORPORATIVO",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "de La Hoz Arce Marco Antonio",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            }
        ]
    },
    {
        sigla: "RCA908",
        nombre: "AUDITORIA DE SISTEMAS DE INFORMACION",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "de La Hoz Arce Marco Antonio",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" }
                ]
            }
        ]
    },
    {
        sigla: "RCA909",
        nombre: "AUDITORIA DE GESTION",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Gil Marin Miseldra Josefina",
                carrera: "281-CONTADOR PÚBLICO Y AUDITOR (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B20" }
                ]
            }
        ]
    },
    {
        sigla: "RDR002",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Cabrolier Balladares Andrea;Escobar Quintana Pedro Manuel;Silva Alliende Matias Blas",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" }
                ]
            }
        ]
    },
    {
        sigla: "RDR102",
        nombre: "DERECHO PRIVADO ROMANO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Valdes Moreno Monica Liliana",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Perez Bravo Carlos Fernand",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D33" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Valdes Moreno Monica Liliana",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            }
        ]
    },
    {
        sigla: "RDR103",
        nombre: "DERECHO CIVIL I",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Ceroni Figueroa Celia Aurora",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E81" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Ceroni Figueroa Celia Aurora",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Abarca Montero Juan Guillermo",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            }
        ]
    },
    {
        sigla: "RDR105",
        nombre: "INTRODUCCIÓN AL DERECHO I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Riffo Elgueta Ernesto Antonio",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Astorga Sepúlveda Cristóbal",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D10" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Gonzalez Cazorla Fabian",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            }
        ]
    },
    {
        sigla: "RDR107",
        nombre: "HABILIDADES PARA LA INVESTIGACION JURIÍDICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Cañete Duarte Rossana Paulina",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Ibarra Lara Jorge",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E30" }
                ]
            }
        ]
    },
    {
        sigla: "RDR108",
        nombre: "HISTORIA DEL DERECHO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Vega Mendez Francisco",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Vega Mendez Francisco",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Robert Valdés Luis Alfonso",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            }
        ]
    },
    {
        sigla: "RDR301",
        nombre: "DERECHO CONSTITUCIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Benavides López Álvaro Fernando",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I07" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Carreño Orellana Carolina Sofía",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E72" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Benavides López Álvaro Fernando",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            }
        ]
    },
    {
        sigla: "RDR302",
        nombre: "DERECHO CANÓNICO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "López . Valeria Karina",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "González López Patricio Andrés",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            }
        ]
    },
    {
        sigla: "RDR303",
        nombre: "DERECHO CIVIL III",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Cárcamo Miranda Juan",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Villarroel Aramayo Daniel",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            }
        ]
    },
    {
        sigla: "RDR304",
        nombre: "DERECHO PROCESAL II",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Cuevas Alé Aldo",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Cuevas Alé Aldo",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Nuñez Rojas Juan Antonio",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I12" }
                ]
            }
        ]
    },
    {
        sigla: "RDR306",
        nombre: "DERECHO ECONÓMICO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Cárcamo Miranda Juan",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Carrasco Matias",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            }
        ]
    },
    {
        sigla: "RDR405",
        nombre: "DERECHO INTERNACIONAL PÚBLICO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Hau Espinosa Boris",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D25" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Santander Vasquez Yuri Antonio",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E61" }
                ]
            }
        ]
    },
    {
        sigla: "RDR501",
        nombre: "DERECHOS FUNDAMENTALES I",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Benavides López Álvaro Fernando",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Silva Alliende Matias Blas",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            }
        ]
    },
    {
        sigla: "RDR502",
        nombre: "DERECHO LABORAL II",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Ormeño Fuenzalida Jorge Osvaldo",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Mateluna Rodriguez Mauricio",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Lucero Caro Camila Fernanda",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            }
        ]
    },
    {
        sigla: "RDR503",
        nombre: "DERECHO CIVIL V",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Gonzalez Cazorla Fabian",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I07" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Perez Bravo Carlos Fernand",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            }
        ]
    },
    {
        sigla: "RDR504",
        nombre: "DERECHO PROCESAL IV",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Rabí González Roberto",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Escobar Quintana Pedro Manuel",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D23" }
                ]
            }
        ]
    },
    {
        sigla: "RDR701",
        nombre: "DERECHO ADMINISTRATIVO I",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Contreras Herrera Pedro José",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Silva Zamora María Ignacia",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E40" }
                ]
            }
        ]
    },
    {
        sigla: "RDR702",
        nombre: "DERECHO A LA SEGURIDAD SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Ormeño Fuenzalida Jorge Osvaldo",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Mateluna Rodriguez Mauricio",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            }
        ]
    },
    {
        sigla: "RDR703",
        nombre: "DERECHO COMERCIAL I",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Kandora Gutiérrez Werner Klaus",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            }
        ]
    },
    {
        sigla: "RDR704",
        nombre: "DERECHO PENAL I",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Parga Urenes Leslie Andrea",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "González Valenzuela Nelson Andrés",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            }
        ]
    },
    {
        sigla: "RDR706",
        nombre: "NEGOCIACIÓN Y MEDIACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Elgueta Rosas Paula",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Contreras Herrera Pedro José",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            }
        ]
    },
    {
        sigla: "RDR707",
        nombre: "DERECHO DE FAMILIA Y SUCESORIO",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Cárcamo Miranda Juan",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Ibarra Lara Jorge",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            }
        ]
    },
    {
        sigla: "RDR901",
        nombre: "ÉTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Astorga Sepúlveda Cristóbal",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Villalobos Fuentes Viviana",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            }
        ]
    },
    {
        sigla: "RDR902",
        nombre: "PROCEDIMIENTO PENAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "San Martin Rodriguez Raul",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Cuevas Alé Aldo",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            }
        ]
    },
    {
        sigla: "RDR903",
        nombre: "DERECHO CONCURSAL",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Arteaga San Martín Armando Agustín",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Kandora Gutiérrez Werner Klaus",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            }
        ]
    },
    {
        sigla: "RDR904",
        nombre: "DERECHO PENAL III",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Santander Vasquez Yuri Antonio",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Pino Reyes Octavio Alejandro",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I09" }
                ]
            }
        ]
    },
    {
        sigla: "RDR905",
        nombre: "DERECHO TRIBUTARIO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Álvarez Cortés Rosa",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D28" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Álvarez Cortés Rosa",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            }
        ]
    },
    {
        sigla: "RDR907",
        nombre: "CLINICA JURIDICA Y LITIGACION II",
        secciones: [
            {
                id: "1",
                cupos: 14,
                profesor: "Sin asignar",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 14,
                profesor: "Sin asignar",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 14,
                profesor: "Sin asignar",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "4",
                cupos: 14,
                profesor: "Sin asignar",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "5",
                cupos: 14,
                profesor: "Sin asignar",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "6",
                cupos: 14,
                profesor: "Sin asignar",
                carrera: "231-DERECHO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RED004",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Palominos Bastías Marcelo Rodrigo",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RED005",
        nombre: "PRÁCTICA PROFESIONAL II DISCAPACIDAD INTELECTUAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RED006",
        nombre: "PRÁCTICA PROFESIONAL II DIFICULTADES DE APRENDIZAJE",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RED101",
        nombre: "BASES BIOLÓGICAS Y NEUROCIENCIAS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Cabezas Valenzuela Bernardo Gabriel",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            }
        ]
    },
    {
        sigla: "RED102",
        nombre: "EDUCACIÓN ESPECIAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Palominos Bastías Marcelo Rodrigo",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E30" }
                ]
            }
        ]
    },
    {
        sigla: "RED105",
        nombre: "COMUNIDAD SOCIOEDUCATIVA INCLUSIVA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Tapia Allendes Natalia",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            }
        ]
    },
    {
        sigla: "RED106",
        nombre: "LENGUAJE ARTÍSTICO EN EDUCACIÓN ESPECIAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Contreras Rodriguez Egidio Levi",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            }
        ]
    },
    {
        sigla: "RED307",
        nombre: "NEUROCIENCIA Y APRENDIZAJE EN EDUCACIÓN ESPECIAL",
        secciones: [
            {
                id: "1",
                cupos: 46,
                profesor: "Rocco Soto Angela Cristina",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            }
        ]
    },
    {
        sigla: "RED310",
        nombre: "EDUCACIÓN EMOCIONAL Y CALIDAD DE VIDA EN EDUCACIÓN ESPECIAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Urzúa Vergara Silvia Patricia",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            }
        ]
    },
    {
        sigla: "RED311",
        nombre: "LENGUA DE SEÑAS I",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Arias González Michelle Scarlett",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E30" }
                ]
            }
        ]
    },
    {
        sigla: "RED312",
        nombre: "PRÁCTICA INICIAL A+S",
        secciones: [
            {
                id: "1",
                cupos: 12,
                profesor: "Gonzalez Romero Claudia",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D35" }
                ]
            },
            {
                id: "2",
                cupos: 12,
                profesor: "Lizana Muñoz Verónica Alejandra",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" }
                ]
            },
            {
                id: "3",
                cupos: 12,
                profesor: "Collante Malverde Carla Denisse",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            }
        ]
    },
    {
        sigla: "RED504",
        nombre: "PROCESOS DE EVALUACIÓN EN DISCAPACIDAD INTELECTUAL",
        secciones: [
            {
                id: "1",
                cupos: 12,
                profesor: "Trengove Thiele Ethel Kathleen del Carmen",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D23" }
                ]
            }
        ]
    },
    {
        sigla: "RED506",
        nombre: "PROCESOS DE EVALUACIÓN EN DIFICULTADES DE APRENDIZAJE",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Tapia Allendes Natalia",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            }
        ]
    },
    {
        sigla: "RED509",
        nombre: "DISCAPACIDAD INTELECTUAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Tome Díaz Pamela Andrea de las Mercedes",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E71" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I11" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I11" }
                ]
            }
        ]
    },
    {
        sigla: "RED511",
        nombre: "DIFICULTADES DE APRENDIZAJE",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Parra Miranda Viviana",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            }
        ]
    },
    {
        sigla: "RED513",
        nombre: "CURRÍCULO DIVERSIFICADO II",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Bilbao Aburto Marcelo Enrique",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Rocco Soto Angela Cristina",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E71" }
                ]
            }
        ]
    },
    {
        sigla: "RED514",
        nombre: "PRÁCTICA INTERMERDIA I A+S",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Ríos Valdés Griselda",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            },
            {
                id: "2",
                cupos: 10,
                profesor: "Cortés Quezada Miriam Elizabeth",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            },
            {
                id: "3",
                cupos: 10,
                profesor: "Blanco Vargas Pamela",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            },
            {
                id: "4",
                cupos: 10,
                profesor: "Baeza Pinto Carolina Alejandra",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            }
        ]
    },
    {
        sigla: "RED703",
        nombre: "PERFILES DE APOYO PARA LA DISCAPACIDAD INTELECTUAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Trengove Thiele Ethel Kathleen del Carmen",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Tome Díaz Pamela Andrea de las Mercedes",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            }
        ]
    },
    {
        sigla: "RED708",
        nombre: "GESTIÓN Y LIDERAZGO DE EQUIPO DE AULA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Ramírez Santibañez Sujey Francisca",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E72" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Parra Miranda Viviana",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            }
        ]
    },
    {
        sigla: "RED709",
        nombre: "PRÁCTICA INTERMEDIA II EN DISCAPACIDAD INTELECTUAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Paoletti Martínez Gigiet",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Leyton Cruz Rodrigo Andres",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D22" }
                ]
            }
        ]
    },
    {
        sigla: "RED710",
        nombre: "AJUSTES CURRICULAR EN DIFICULTADES DE APRENDIZAJE A+S",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Maldonado Novoa Marcela",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            }
        ]
    },
    {
        sigla: "RED711",
        nombre: "PRÁCTICA INTERMEDIA II EN DIFICULTADES DE APRENDIZAJE",
        secciones: [
            {
                id: "1",
                cupos: 14,
                profesor: "Catalan Diez Javiera Alejandra",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            },
            {
                id: "2",
                cupos: 14,
                profesor: "Torrejón Balladares Carolina Ximena",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            }
        ]
    },
    {
        sigla: "RED902",
        nombre: "DISEÑO Y EVALUACIÓN DE PROYECTOS INCLUSIVOS",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Ramírez Santibañez Sujey Francisca",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Vilches Piña Daniela",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B31" }
                ]
            }
        ]
    },
    {
        sigla: "RED906",
        nombre: "TRABAJO GRADO LICENCIATURA EN EDUCACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Palominos Bastías Marcelo Rodrigo",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E40" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Vidal Espinoza Rubén Osvaldo",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            }
        ]
    },
    {
        sigla: "RED907",
        nombre: "PRÁCTICA PROFESIONAL I DISCAPACIDAD INTELECTUAL",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RED908",
        nombre: "PRÁCTICA PROFESIONAL I DIFICULTADES DE APRENDIZAJE",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "051-PEDAGOGÍA EN EDUCACIÓN DIFERENCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "REF001",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 12,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "REF003",
        nombre: "PRÁCTICA PROFESIONAL II",
        secciones: [
            {
                id: "1",
                cupos: 12,
                profesor: "Bravo Rojas Patricia del Carmen",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "REF101",
        nombre: "NATACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Pauvif Carcamo Francisca Andrea",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-P01" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-P01" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-P01" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Pauvif Carcamo Francisca Andrea",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-P01" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-P01" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-P01" }
                ]
            }
        ]
    },
    {
        sigla: "REF102",
        nombre: "BASES DE UNA APTITUD Y CONDICIÓN SALUDABLE",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Silva Sanchez Orlando",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Pérez Suárez Yury Exequiel",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" }
                ]
            }
        ]
    },
    {
        sigla: "REF105",
        nombre: "BIOENERGETICA APLICADA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Osorio Aud Johanna Marisol",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Osorio Aud Johanna Marisol",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" }
                ]
            }
        ]
    },
    {
        sigla: "REF107",
        nombre: "EDUCACIÓN DEL RITMO Y EXPRESIÓN CORPORAL",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "González Flores Patricia del Carmen",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "González Flores Patricia del Carmen",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" }
                ]
            }
        ]
    },
    {
        sigla: "REF301",
        nombre: "FUNDAMENTOS DIDÁCTICOS DE LOS DEPORTES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Toledo Contreras Patricio Ernesto",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-G50" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-G50" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-G50" }
                ]
            }
        ]
    },
    {
        sigla: "REF302",
        nombre: "FUNDAMENTOS DE LA ED. FÍSICA Y EL DEPORTE",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Encina . Virginia",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" }
                ]
            }
        ]
    },
    {
        sigla: "REF304",
        nombre: "GIMNASIA",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Palma Vergara Andrea del Carmen",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-G50" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-G50" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-G50" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Palma Vergara Andrea del Carmen",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-G50" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-G50" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-G50" }
                ]
            }
        ]
    },
    {
        sigla: "REF305",
        nombre: "BIOMECANICA APLICADA",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Diaz . Maria Teresa",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "López Lecaros Bárbara Beatriz",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" }
                ]
            }
        ]
    },
    {
        sigla: "REF501",
        nombre: "VOLEIBOL",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Sanchez Saavedra Enrique Antonio",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" }
                ]
            },
            {
                id: "3",
                cupos: 25,
                profesor: "Sanchez Saavedra Enrique Antonio",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" }
                ]
            },
            {
                id: "4",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LCG" }
                ]
            }
        ]
    },
    {
        sigla: "REF503",
        nombre: "METODOLOGÍA Y PLANIFICACIÓN DEL ENTRENAMIENTO DEPORTIVO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Segueida Lorca Álvaro Augusto",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Valenzuela Contreras Luis Marcel",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" }
                ]
            }
        ]
    },
    {
        sigla: "REF505",
        nombre: "LIDERAZGO Y RESOLUCIÓN DE CONFLICTOS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Flores Valenzuela Carlos Felipe",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Flores Valenzuela Carlos Felipe",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" }
                ]
            }
        ]
    },
    {
        sigla: "REF506",
        nombre: "TALLER DE NUTRICIÓN APLICADA A LA EDUCACIÓN FÍSICA Y DEPORTES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Morales Rios Carolina",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Morales Rios Carolina",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" }
                ]
            }
        ]
    },
    {
        sigla: "REF701",
        nombre: "DISEÑO, EVALUACIÓN DE PROYECTOS Y EVENTOS DEPORTIVOS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Berríos Fonseca Paula Andrea Margarita",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Berríos Fonseca Paula Andrea Margarita",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" }
                ]
            }
        ]
    },
    {
        sigla: "REF703",
        nombre: "EPIDEMIOLOGÍA Y PRESCRIPCIÓN DEL EJERCICIO FÍSICO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Bravo Rojas Patricia del Carmen",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Bravo Rojas Patricia del Carmen",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" }
                ]
            }
        ]
    },
    {
        sigla: "REF706",
        nombre: "PRÁCTICA ESCOLAR",
        secciones: [
            {
                id: "1",
                cupos: 14,
                profesor: "Pauvif Carcamo Francisca Andrea",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 14,
                profesor: "Valenzuela Contreras Luis Marcel",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "3",
                cupos: 14,
                profesor: "Salvatierra Calderón Vanessa Andrea",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "4",
                cupos: 14,
                profesor: "Morales Rios Carolina",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "5",
                cupos: 14,
                profesor: "Bravo Rojas Patricia del Carmen",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD0" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "6",
                cupos: 14,
                profesor: "Varela Palacios María Andrea del Sagrado Corazón",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "REF707",
        nombre: "DIDÁCTICA DE LA EDUCACIÓN FÍSICA II",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Vásquez Herrera Camila Paz",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Vásquez Herrera Camila Paz",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" }
                ]
            }
        ]
    },
    {
        sigla: "REF708",
        nombre: "ACTIVIDADES RECREATIVAS EN CONTACTO CON LA NATURALEZA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Soto Rojas Jesús Alejandro",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Soto Rojas Jesús Alejandro",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" }
                ]
            }
        ]
    },
    {
        sigla: "REF901",
        nombre: "TALLER DE INVESTIGACIÓN EN ACTIVIDAD FÍSICA",
        secciones: [
            {
                id: "1",
                cupos: 12,
                profesor: "Flores Ferro Elizabeth Rosario",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" }
                ]
            },
            {
                id: "2",
                cupos: 12,
                profesor: "Flores Ferro Elizabeth Rosario",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT1" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT1" }
                ]
            },
            {
                id: "3",
                cupos: 12,
                profesor: "Brunaud Vega Víctor",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" }
                ]
            },
            {
                id: "4",
                cupos: 12,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" }
                ]
            }
        ]
    },
    {
        sigla: "REF902",
        nombre: "DEPORTES COMPLEMENTARIOS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Martinez Diaz Hugo",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Martinez Diaz Hugo",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-CLC" }
                ]
            }
        ]
    },
    {
        sigla: "REF906",
        nombre: "PRÁCTICA PROFESIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 16,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 16,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA8" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "3",
                cupos: 16,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "4",
                cupos: 16,
                profesor: "Sin asignar",
                carrera: "081-PEDAGOGÍA EN EDUCACIÓN FÍSICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "REN001",
        nombre: "INTERNADO II",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "REN002",
        nombre: "EXAMEN DE TÍTULO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "López Beltrán Ana María",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD0" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD0" }
                ]
            }
        ]
    },
    {
        sigla: "REN106",
        nombre: "QUÍMICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LA3" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LA3" }
                ]
            }
        ]
    },
    {
        sigla: "REN107",
        nombre: "MORFO FUNCIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Espinoza Olmedo Rodrigo",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LA7" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Chandía Sánchez Katherine Pamela",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF6" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Aravena Lainez Jesús Ignacio",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Espinoza Olmedo Rodrigo",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" }
                ]
            }
        ]
    },
    {
        sigla: "REN108",
        nombre: "SEGURIDAD DEL CUIDADO Y PRIMEROS AUXILIOS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Tapia Colombara Claudia;Fernandez Aguirre Claudia",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Acuña Vásquez Catalina Esther;Vargas Villaseca Ximena Andrea",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Tapia Colombara Claudia;Rodríguez Villafan Melissa Alejandra",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Zuñiga Ivicevic Ljubiza Helen",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS8" }
                ]
            }
        ]
    },
    {
        sigla: "REN109",
        nombre: "BIOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LC4" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "REN202",
        nombre: "INTRODUCCIÓN A LA CIENCIA DE LA ENFERMERÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Vergara Navarrete Natalia Isabel",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Becerra Salas Rossana Ester",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Silva Sánchez Camilo Andrés",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Silva Sánchez Camilo Andrés",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" }
                ]
            }
        ]
    },
    {
        sigla: "REN307",
        nombre: "PSICOLOGÍA GENERAL Y DEL DESARROLLO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Hidalgo Bruna Gerardo Santiago",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Hidalgo Bruna Gerardo Santiago",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Hidalgo Bruna Gerardo Santiago",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" }
                ]
            }
        ]
    },
    {
        sigla: "REN308",
        nombre: "GESTIÓN DEL CUIDADO EN EL CURSO DE LA VIDA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Rodríguez Villafan Melissa Alejandra;Rojas Vargas Marcia Andrea;Vergara Navarrete Natalia Isabel",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Rojas Vargas Marcia Andrea;Vergara Navarrete Natalia Isabel",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Rojas Vargas Marcia Andrea;Sade Sánchez Zamira",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" }
                ]
            }
        ]
    },
    {
        sigla: "REN309",
        nombre: "INTEGRADO DE FISIOLOGÍA Y FISIOPATOLOGÍA II",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Rojas Manzanares Matías",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LP2" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LP2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Espinoza Olmedo Rodrigo",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LP2" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LP2" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Barahona Videla Cristian Marcelo",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LP2" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LP2" }
                ]
            }
        ]
    },
    {
        sigla: "REN310",
        nombre: "MICROBIOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Pacheco de La Fuente Teresa Angélica",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Pacheco de La Fuente Teresa Angélica",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Pacheco de La Fuente Teresa Angélica",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Rincon de Gil Rita Cristina",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LA5" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" }
                ]
            }
        ]
    },
    {
        sigla: "REN311",
        nombre: "FARMACOLOGÍA PARA ENFERMERÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Garrido Becerra Marcela Alejandra",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LA4" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LA4" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Cherres Sotomayor María Angélica",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LD0" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LD0" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Garrido Becerra Marcela Alejandra",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LT1" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LT1" }
                ]
            }
        ]
    },
    {
        sigla: "REN511",
        nombre: "GESTIÓN ORGANIZACIONAL PARA ENFERMERÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Francesconi Butikofer Helga",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Ardiles Vergara Evelyn del Carmen",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Francesconi Butikofer Helga",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Ardiles Vergara Evelyn del Carmen",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" }
                ]
            }
        ]
    },
    {
        sigla: "REN512",
        nombre: "ENFERMERÍA EN SALUD COMUNITARIA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Alarcón Amaro Pamela Paz",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Vergara Navarrete Natalia Isabel;Román Cárcamo Paulina Goretty",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" }
                ]
            }
        ]
    },
    {
        sigla: "REN513",
        nombre: "GESTIÓN DEL CUIDADO EN NIÑOS/AS Y ADOLESCENTES I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Cherres Sotomayor María Angélica",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Garrido Becerra Marcela Alejandra;Fernandez Aguirre Claudia",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "SIMULACIÓN", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "REN514",
        nombre: "GESTIÓN DEL CUIDADO EN EL ADULTO II",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Zuñiga Ivicevic Ljubiza Helen",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 20,
                profesor: "Rojas Vargas Marcia Andrea",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "3",
                cupos: 30,
                profesor: "Zuñiga Ivicevic Ljubiza Helen",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "REN515",
        nombre: "ENFERMERÍA BASADA EN LA EVIDENCIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Becerra Salas Rossana Ester",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Santander Rodríguez María Paz",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Becerra Salas Rossana Ester",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Lagos Sánchez Zita",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" }
                ]
            }
        ]
    },
    {
        sigla: "REN707",
        nombre: "DISEÑO METODOLÓGICO Y PENSAMIENTO CRÍTICO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Silva Sánchez Camilo Andrés",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA7" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Santander Rodríguez María Paz",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" }
                ]
            },
            {
                id: "3",
                cupos: 30,
                profesor: "Lagos Sánchez Zita",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" }
                ]
            },
            {
                id: "4",
                cupos: 30,
                profesor: "Carrier Echeverria Natalia Alejandra Carri",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" }
                ]
            }
        ]
    },
    {
        sigla: "REN708",
        nombre: "CUIDADOS DE ENFERMERIA EN NIÑOS/AS CON NECESIDADES ESPECIALES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Cherres Sotomayor María Angélica",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Garrido Becerra Marcela Alejandra",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Román Cárcamo Paulina Goretty",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" }
                ]
            }
        ]
    },
    {
        sigla: "REN709",
        nombre: "CUIDADOS DE ENFERMERIA EN EL ADULTO II",
        secciones: [
            {
                id: "1",
                cupos: 47,
                profesor: "Zuñiga Ivicevic Ljubiza Helen",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Rojas Vargas Marcia Andrea",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "3",
                cupos: 47,
                profesor: "Becerra Salas Rossana Ester",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "REN710",
        nombre: "MEJORA CONTINUA DEL CUIDADO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Ardiles Vergara Evelyn del Carmen",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Ardiles Vergara Evelyn del Carmen",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" }
                ]
            }
        ]
    },
    {
        sigla: "REN711",
        nombre: "CUIDADOS DE ENFERMERIA EN SITUACIONES DE URGENCIA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Ortiz Correa Marta Elena",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS7" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Becerra Salas Rossana Ester;Tapia Colombara Claudia;Sade Sánchez Zamira",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS0" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Arancibia Figueroa Victoria",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "SIMULACIÓN", sala: "Lo Cañas-LS9" }
                ]
            }
        ]
    },
    {
        sigla: "REN901",
        nombre: "INTERNADO I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "371-ENFERMERIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "REP005",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "REP006",
        nombre: "PRÁCTICA PROFESIONAL: EN LA ESPECIALIZACIÓN Y ACTIVIDAD TITULACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "REP109",
        nombre: "SABER PEDAGÓGICOS EN LA EDUCACIÓN PARVULARIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Lamig López Patricia",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            }
        ]
    },
    {
        sigla: "REP110",
        nombre: "JUEGO, APRENDIZAJE E INFANCIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "López León Carmen Loreto",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D23" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Collao Díaz Oscar Fernando",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I07" }
                ]
            }
        ]
    },
    {
        sigla: "REP111",
        nombre: "SALUD Y BIENESTAR DE LAS INFANCIAS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            }
        ]
    },
    {
        sigla: "REP112",
        nombre: "FUNDAMENTOS NEUROCIENTÍFICOS DEL APRENDIZAJE",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Contreras Paredes Norton Daniel",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            }
        ]
    },
    {
        sigla: "REP301",
        nombre: "CURRÍCULUM EN EDUCACIÓN PARVULARIA",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            }
        ]
    },
    {
        sigla: "REP304",
        nombre: "ESTRATEGIAS DE ABORDAJE A LA DIVERSIDAD I",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Morales Duarte Joice Evelyn",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            }
        ]
    },
    {
        sigla: "REP307",
        nombre: "PRÁCTICA INICIAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Márquez San Martín Gabriela del Pilar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Nadal Gajardo María Victoria",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Véjar Arancibia Jéssica",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" }
                ]
            }
        ]
    },
    {
        sigla: "REP504",
        nombre: "ESTRATEGIAS DE ABORDAJE A LA DIVERSIDAD II",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            }
        ]
    },
    {
        sigla: "REP505",
        nombre: "DIDÁCTICA ESPECÍFICA: ALFABETIZACIÓN INICIAL",
        secciones: [
            {
                id: "1",
                cupos: 17,
                profesor: "Riquelme Arredondo Angelica",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            },
            {
                id: "2",
                cupos: 17,
                profesor: "Achavar Valencia Cristina Catalina",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            }
        ]
    },
    {
        sigla: "REP506",
        nombre: "LENGUAJE ARTÍSTICO EN EL PÁRVULO II: ARTES VISUALES",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I12" }
                ]
            }
        ]
    },
    {
        sigla: "REP507",
        nombre: "PLANIFICACIÓN Y EVALUACIÓN PARA EL APRENDIZAJE I",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Morales Muñoz Ximena Carolina",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E80" }
                ]
            }
        ]
    },
    {
        sigla: "REP509",
        nombre: "LIDERAZGO PEDAGÓGICO",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Cayulef Ojeda Claudia del Pilar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            }
        ]
    },
    {
        sigla: "REP510",
        nombre: "PRÁCTICA INTERMEDIA I",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Cayulef Ojeda Claudia del Pilar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Cárcamo . Sandra",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "González . Pilar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "REP703",
        nombre: "GESTIÓN DE CENTROS EDUCATIVOS INFANTILES",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "REP706",
        nombre: "FAMILIA Y CONTEXTOS DE APRENDIZAJE",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" }
                ]
            }
        ]
    },
    {
        sigla: "REP707",
        nombre: "DIDÁCTICA ESPECÍFICA: CIENCIAS NATURALES EN EL PÁRVULO",
        secciones: [
            {
                id: "1",
                cupos: 23,
                profesor: "Oyaneder Fernández Myriam Haydee",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            },
            {
                id: "2",
                cupos: 23,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A10" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A10" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            }
        ]
    },
    {
        sigla: "REP708",
        nombre: "PRÁCTICA INTERMEDIA: IMPLEMENTACIÓN PEDAGÓGICA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Reyes Ochoa Mónica de Lourdes",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Pizarro Valenzuela Karen Andrea",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "REP901",
        nombre: "TALLER DE INTEGRACIÓN II",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            }
        ]
    },
    {
        sigla: "REP908",
        nombre: "HERRAMIENTAS BIOINTELIGENTES",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Oyaneder Fernández Myriam Haydee",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" }
                ]
            }
        ]
    },
    {
        sigla: "REP909",
        nombre: "ARTE INTEGRADO EN NIVEL TRANSICIÓN",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Ramirez Pérez Alejandro",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E40" }
                ]
            }
        ]
    },
    {
        sigla: "REP910",
        nombre: "INVESTIGACIÓN EDUCATIVA EN LA INFANCIA",
        secciones: [
            {
                id: "1",
                cupos: 17,
                profesor: "Riquelme Arredondo Angelica",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D22" }
                ]
            },
            {
                id: "2",
                cupos: 17,
                profesor: "Achavar Valencia Cristina Catalina",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" }
                ]
            }
        ]
    },
    {
        sigla: "REP911",
        nombre: "PRÁCTICA PROFESIONAL: GESTIÓN CON LA COMUNIDAD EDUCATIVA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "041-EDUCACIÓN PARVULARIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RFO004",
        nombre: "PRACTICA PROFESIONAL EN SALUD II",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO005",
        nombre: "PRACTICA PROFESIONAL EN EDUCACION II",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO006",
        nombre: "TITULO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD0" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD0" }
                ]
            }
        ]
    },
    {
        sigla: "RFO101",
        nombre: "APROXIMACIÓN A LA FONOAUDIOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" }
                ]
            }
        ]
    },
    {
        sigla: "RFO102",
        nombre: "MORFOLOGÍA Y FUNCIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "TALLER", sala: "Lo Cañas-LS1" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LS1" }
                ]
            }
        ]
    },
    {
        sigla: "RFO104",
        nombre: "SALUD PÚBLICA Y ATENCIÓN PRIMARIA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" }
                ]
            }
        ]
    },
    {
        sigla: "RFO105",
        nombre: "RAZONAMIENTO MATEMATICO Y BASES DE LA FISICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LF5" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LF5" }
                ]
            }
        ]
    },
    {
        sigla: "RFO106",
        nombre: "PSICOLOGIA Y SALUD",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" }
                ]
            }
        ]
    },
    {
        sigla: "RFO107",
        nombre: "BIOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" }
                ]
            }
        ]
    },
    {
        sigla: "RFO301",
        nombre: "MORFOSINTAXIS",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "TALLER", sala: "Lo Cañas-LA3" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "TALLER", sala: "Lo Cañas-LA3" }
                ]
            }
        ]
    },
    {
        sigla: "RFO302",
        nombre: "BASES DE NEUROCIENCIAS Y NEURODESARROLLO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LF2" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "TALLER", sala: "Lo Cañas-LA7" }
                ]
            }
        ]
    },
    {
        sigla: "RFO304",
        nombre: "FISIOPATOLOGÍA CLÍNICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF2" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LF2" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "TALLER", sala: "Lo Cañas-LF2" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LF2" }
                ]
            }
        ]
    },
    {
        sigla: "RFO501",
        nombre: "PSICOLINGÜÍSTICA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LE4" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LE4" }
                ]
            }
        ]
    },
    {
        sigla: "RFO506",
        nombre: "NEUROPSICOLOGIA Y NEUROLINGUISTICA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF5" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LF5" }
                ]
            }
        ]
    },
    {
        sigla: "RFO507",
        nombre: "FISIOLOGIA DE LA VOZ NORMAL Y PATOLOGICA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LE5" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LE5" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LE5" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LE5" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LE5" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO509",
        nombre: "BIOETICA APLICADA A LA FONOAUDIOLOGIA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LF1" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "TALLER", sala: "Lo Cañas-LF1" }
                ]
            }
        ]
    },
    {
        sigla: "RFO605",
        nombre: "AUDIOLOGÍA, EQUILIBRIO Y POSTURA",
        secciones: [
            {
                id: "1",
                cupos: 42,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LE6" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LE6" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LE6" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LE6" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LE6" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LE6" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LE6" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-LE7" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "PRACTICA", sala: "Lo Cañas-LE7" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "PRACTICA", sala: "Lo Cañas-LE7" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "PRACTICA", sala: "Lo Cañas-LE7" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "PRACTICA", sala: "Lo Cañas-LE7" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-LE7" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "PRACTICA", sala: "Lo Cañas-LE7" }
                ]
            }
        ]
    },
    {
        sigla: "RFO703",
        nombre: "TRASTORNO DE LA COGNICIÓN, LA COMUNICACIÓN Y DEL LENGUAJE EN ADULTOS Y ADULTOS MAYORES",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LE8" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LE8" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO704",
        nombre: "ALIMENTACIÓN Y DEGLUCIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LE9" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LE9" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LE9" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO707",
        nombre: "ABORDAJE DE LOS TRASTORNOS DEL DESARROLLO DEL LENGUAJE Y LA COMUNICACION",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LE4" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LE4" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO708",
        nombre: "ABORDAJE DEL HABLA Y LA MOTRICIDAD OROFACIAL",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LE9" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LE9" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO709",
        nombre: "DIAGNOSTICO E INTERVENCION FONOAUDIOLOGICA COMUNITARIA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "PRACTICA", sala: "Lo Cañas-LA7" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "PRACTICA", sala: "Lo Cañas-LA7" }
                ]
            }
        ]
    },
    {
        sigla: "RFO905",
        nombre: "PRACTICA PROFESIONAL EN SALUD I",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO906",
        nombre: "PRACTICA PROFESIONAL EN EDUCACION I",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RFO907",
        nombre: "GRADO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "361-FONOAUDIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" }
                ]
            }
        ]
    },
    {
        sigla: "RIC001",
        nombre: "PRÁCTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Sin asignar",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RIC002",
        nombre: "JUEGO DE NEGOCIOS",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Stuardo Tapia Cristian Ignacio",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-T22" },
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-T22" }
                ]
            }
        ]
    },
    {
        sigla: "RIC103",
        nombre: "MATEMÁTICA Y PENSAMIENTO LÓGICO",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Gaete Montes Nora",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E52-A" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E61-A" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Tapia Poblete María Victoria",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-D13-A" }
                ]
            }
        ]
    },
    {
        sigla: "RIC104",
        nombre: "CONTABILIDAD PARA LAS ORGANIZACIONES",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Jerez Arrué Mabel Zingara",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Gil Marin Miseldra Josefina",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Vilches Troncoso Martin Ricardo",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            }
        ]
    },
    {
        sigla: "RIC107",
        nombre: "INGLES I",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Contreras Briones Yuri",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Contreras Briones Yuri",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C01" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Zuta Castillo Verenice de los Ángeles",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D10" }
                ]
            }
        ]
    },
    {
        sigla: "RIC108",
        nombre: "ADMINISTRACIÓN DE ORGANIZACIONES",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Riveros Sudy Jorge Alejandro",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C01" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sanhueza Muñoz Germán Oliver",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Muñoz Villalobos Álvaro Orlando",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            }
        ]
    },
    {
        sigla: "RIC109",
        nombre: "HERRAMIENTAS DIGITALES PARA LA GESTIÓN",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Nieto Gutiérrez Magdalena Agustina",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "de La Hoz Arce Marco Antonio",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "TOCORNAL-T3A" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Martínez Morales Juan Manuel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            }
        ]
    },
    {
        sigla: "RIC303",
        nombre: "MATEMÁTICA PARA LOS NEGOCIOS II",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Gaete Montes Nora",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-C30-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Tapia Poblete María Victoria",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E52-A" }
                ]
            }
        ]
    },
    {
        sigla: "RIC304",
        nombre: "CONTABILIDAD PARA LA TOMA DE DECISIONES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Jerez Arrué Mabel Zingara",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E41" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Gomez Salvador Miguel Alberto",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            }
        ]
    },
    {
        sigla: "RIC305",
        nombre: "INGLÉS III",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Contreras Briones Yuri",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E82" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Zuta Castillo Verenice de los Ángeles",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            }
        ]
    },
    {
        sigla: "RIC306",
        nombre: "DERECHO COMERCIAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Alvarez Undurraga Gabriel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E72" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Bautista Paredes Miguel Angel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            }
        ]
    },
    {
        sigla: "RIC307",
        nombre: "ANÁLISIS ECONÓMICO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Velastegui Martínez Luis Ángel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-D01-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Moreno Zea Maria Elena",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-B30-A" }
                ]
            }
        ]
    },
    {
        sigla: "RIC505",
        nombre: "MARKETING",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Vidal Buitano Agustin",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            }
        ]
    },
    {
        sigla: "RIC507",
        nombre: "GESTIÓN ESTRATÉGICA DE PERSONAS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Muñoz Villalobos Álvaro Orlando",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E63" }
                ]
            }
        ]
    },
    {
        sigla: "RIC508",
        nombre: "MICROECONOMÍA APLICADA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Gallegos Castillo Eduardo Andrés",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-D27-A" }
                ]
            }
        ]
    },
    {
        sigla: "RIC509",
        nombre: "ANÁLISIS DE DATOS II",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Smith Uldall Jerome Peter Franklyn",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            }
        ]
    },
    {
        sigla: "RIC510",
        nombre: "MERCADO DE CAPITALES",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sanhueza Herrera Aliro Joel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Olivares Brito César Andrés",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            }
        ]
    },
    {
        sigla: "RIC604",
        nombre: "FINANZAS CORPORATIVAS",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sanhueza Herrera Aliro Joel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            }
        ]
    },
    {
        sigla: "RIC701",
        nombre: "GESTIÓN DE PERSONAS II",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Muñoz Villalobos Álvaro Orlando",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            }
        ]
    },
    {
        sigla: "RIC702",
        nombre: "DERECHO TRIBUTARIO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Bautista Paredes Miguel Angel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            }
        ]
    },
    {
        sigla: "RIC703",
        nombre: "MACROECONOMÍA II",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Velastegui Martínez Luis Ángel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-B21-A" }
                ]
            }
        ]
    },
    {
        sigla: "RIC707",
        nombre: "MARKETING ESTRATÉGICO",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Vidal Buitano Agustin",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "RIC708",
        nombre: "FUNDAMENTOS DE EMPRENDIMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Cornejo Zúñiga Guillermo Manuel",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            }
        ]
    },
    {
        sigla: "RIC801",
        nombre: "CONTROL DE GESTIÓN",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Castro Jara Mauricio",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            }
        ]
    },
    {
        sigla: "RIC904",
        nombre: "ÉTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Allende Saa Rolando Víctor",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            }
        ]
    },
    {
        sigla: "RIC907",
        nombre: "INNOVACION SOCIAL Y EMPRENDIMIENTO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E82" }
                ]
            }
        ]
    },
    {
        sigla: "RIC908",
        nombre: "GESTION ESTRATEGICA DE ORGANIZACIONES",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Stuardo Tapia Cristian Ignacio",
                carrera: "141-INGENIERÍA COMERCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B22" }
                ]
            }
        ]
    },
    {
        sigla: "RKI001",
        nombre: "MÓDULO DE TITULACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI002",
        nombre: "INTERNADO PROFESIONAL IV",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI003",
        nombre: "INTERNADO PROFESIONAL V",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI102",
        nombre: "MORFOLOGIA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" }
                ]
            }
        ]
    },
    {
        sigla: "RKI103",
        nombre: "QUÍMICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF5" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LF5" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LA7" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LA7" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" }
                ]
            }
        ]
    },
    {
        sigla: "RKI104",
        nombre: "FUNDAMENTOS DE LA PROFESIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF3" }
                ]
            }
        ]
    },
    {
        sigla: "RKI105",
        nombre: "BIOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LA7" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF4" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LF4" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LC5" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LC5" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LT2" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF2" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LF2" }
                ]
            }
        ]
    },
    {
        sigla: "RKI205",
        nombre: "HABILIDADES CLÍNICAS TRANSVERSALES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI301",
        nombre: "FISIOLOGÍA ARTÍCULAR",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA5" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS2" }
                ]
            }
        ]
    },
    {
        sigla: "RKI302",
        nombre: "NEUROCIENCIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LD2" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LC6" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LC6" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD4" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LD4" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD4" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" }
                ]
            }
        ]
    },
    {
        sigla: "RKI303",
        nombre: "FUNCIÓN SISTÉMICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA3" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF6" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LF6" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF5" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF3" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LF3" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" }
                ]
            }
        ]
    },
    {
        sigla: "RKI305",
        nombre: "PSICOLOGÍA Y SALUD",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "PRACTICA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "PRACTICA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "PRACTICA", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT1" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LT1" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "PRACTICA", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "PRACTICA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI306",
        nombre: "BIOETICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA6" }
                ]
            }
        ]
    },
    {
        sigla: "RKI404",
        nombre: "GESTIÓN EN SALUD",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" }
                ]
            }
        ]
    },
    {
        sigla: "RKI502",
        nombre: "FISIOLOGÍA DEL EJERCICIO Y LA PRESCRIPCIÓN DE LA ACTIVIDAD FÍSICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" }
                ]
            }
        ]
    },
    {
        sigla: "RKI504",
        nombre: "ATENCIÓN PRIMARIA Y SALUD FAMILIAR",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LD1" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LD1" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LA0" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LA0" }
                ]
            }
        ]
    },
    {
        sigla: "RKI506",
        nombre: "BASES DE LA EVALUACIÓN E INTEVENCIÓN KINÉSICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI701",
        nombre: "INTERVENCIÓN KINESIOLÓGICA MÚSCULO - ESQUELÉTICA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF4" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI702",
        nombre: "INTERVENCIÓN KINESIOLÓGICA EN NEUROREHABILITACIÓN I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC6" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS5" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CAMPOS CLÍNICOS", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI704",
        nombre: "KINESIOLOGÍA BASADA EN LA EVIDENCIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC5" }
                ]
            }
        ]
    },
    {
        sigla: "RKI707",
        nombre: "INTERVENCION KINESIOLOGICA CARDIORRESPIRATORIA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-TRN" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-TRN" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "SIMULACIÓN", sala: "Lo Cañas-TRN" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "SIMULACIÓN", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI708",
        nombre: "PROYECTOS DE INTERVENCION COMUNITARIA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC2" }
                ]
            }
        ]
    },
    {
        sigla: "RKI805",
        nombre: "AGENTES FÍSICOS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD1" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LGT" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LS6" }
                ]
            }
        ]
    },
    {
        sigla: "RKI901",
        nombre: "INTERNADO PROFESIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI902",
        nombre: "INTERNADO PROFESIONAL II",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RKI903",
        nombre: "INTERNADO PROFESIONAL III",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "271-KINESIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Lo Cañas-TRN" }
                ]
            }
        ]
    },
    {
        sigla: "RPA101",
        nombre: "APRECIACIÓN ESTÉTICA DE LAS MANIFESTACIONES ARTÍSTICAS",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Narváez León Angelo Antonio",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-AUD" }
                ]
            }
        ]
    },
    {
        sigla: "RPA501",
        nombre: "ARTES MEDIALES",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Lazcano Ruiz Gabriela Estephania",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I12" }
                ]
            }
        ]
    },
    {
        sigla: "RPA701",
        nombre: "ÉTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Vallejos Fabres Cristóbal Enrique",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I09" }
                ]
            }
        ]
    },
    {
        sigla: "RPA702",
        nombre: "PATRIMONIO Y EDUCACIÓN ARTÍSTICA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Albucco Henriquez Jose Nicolas",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-AUD" }
                ]
            }
        ]
    },
    {
        sigla: "RPA703",
        nombre: "PRÁCTICA INTERMEDIA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Miranda Vasconcello Carla Patricia",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 9,
                profesor: "Molina Torres Cristián",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPA902",
        nombre: "INVESTIGACIÓN EN EDUCACIÓN ARTÍSTICA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Vallejos Fabres Cristóbal Enrique",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I12" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I12" }
                ]
            }
        ]
    },
    {
        sigla: "RPA903",
        nombre: "DIDÁCTICA INTERDISCIPLINARIA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Donoso Pérez Mildred Sofía",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I08" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Gonzalez Vilches Felipe Alejandro",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I09" }
                ]
            }
        ]
    },
    {
        sigla: "RPA904",
        nombre: "PRÁCTICA PROFESIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Poblete Varas José Eugenio",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Godoy Valdebenito Paula",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Lazcano Ruiz Gabriela Estephania",
                carrera: "251-PEDAGOGÍA EN EDUCACIÓN ARTÍSTICA ENSEÑANZA BÁSICA Y MEDIA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPB003",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPB004",
        nombre: "PRÁCTICA PROFESIONAL II",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPB106",
        nombre: "BIOLOGÍA DEL SER HUMANO Y NEUROCIENCIAS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Lazcano . Karla",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E72" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Lazcano . Karla",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Martes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Jueves", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            }
        ]
    },
    {
        sigla: "RPB107",
        nombre: "APRENDIZAJE DE LOS NÚMEROS Y SU DIDÁCTICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Alarcón Valenzuela Javier",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E71" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Alarcón Valenzuela Javier",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Lunes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Miércoles", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            }
        ]
    },
    {
        sigla: "RPB108",
        nombre: "BASES PARA LA ENSEÑANZA DEL LENGUAJE Y LA COMUNICACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Astudillo .Olivares Richard Patricio",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            }
        ]
    },
    {
        sigla: "RPB109",
        nombre: "HISTORIA Y AUTONOMÍA DEL SUJETO PARA LA FORMACIÓN CIUDADANA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Santibáñez Moreno Gilda del Pilar",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            },
            {
                id: "2",
                cupos: 40,
                profesor: "Santibáñez Moreno Gilda del Pilar",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Viernes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            }
        ]
    },
    {
        sigla: "RPB204",
        nombre: "PRÁCTICA INICIAL",
        secciones: [
            {
                id: "1",
                cupos: 18,
                profesor: "Roman Berrios Marcela Valeska",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 17,
                profesor: "Pérez Aguayo Pamela Isabel",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "4",
                cupos: 20,
                profesor: "Reyes . Ximena",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "5",
                cupos: 21,
                profesor: "Carvajal Polanco Isabel Carolina",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPB307",
        nombre: "NATURALEZA DE LA CIENCIA Y SU DIDÁCTICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Anabalon . Karen",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Alarcón Barraza Jocelyn",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            }
        ]
    },
    {
        sigla: "RPB308",
        nombre: "APRENDIZAJE DE LA GEOMETRÍA, MEDICIÓN Y SU DIDÁCTICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Alcaíno Marín Salvador Alejandro",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Miércoles", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Jueves", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            }
        ]
    },
    {
        sigla: "RPB309",
        nombre: "LECTURA, ESCRITURA INICIAL Y SU DIDÁCTICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Ospina Canencio Cielo",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Ospina Canencio Cielo",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Lunes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Martes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            }
        ]
    },
    {
        sigla: "RPB310",
        nombre: "MUNDO SOCIAL: HISTORIA Y GEOGRAFÍA Y SU DIDÁCTICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "López Cvitanic Nicolás Francisco",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D23" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Campos Zambrano Annais",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            }
        ]
    },
    {
        sigla: "RPB506",
        nombre: "MATERIA, FUERZA, ENERGÍA Y SU DIDÁCTICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Reyes Lisoni María Irene",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E61" }
                ]
            },
            {
                id: "2",
                cupos: 5,
                profesor: "Reyes Lisoni María Irene",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Lunes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Martes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            }
        ]
    },
    {
        sigla: "RPB507",
        nombre: "APRENDIZAJE DE LOS SISTEMAS NUMÉRICOS Y SU DIDÁCTICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B30" }
                ]
            },
            {
                id: "2",
                cupos: 5,
                profesor: "Cerda Galaz Luis",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Miércoles", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Jueves", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            }
        ]
    },
    {
        sigla: "RPB508",
        nombre: "ENSEÑANZA DE LA ESCRITURA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "González Martínez Víctor Manuel",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            },
            {
                id: "2",
                cupos: 7,
                profesor: "Sin asignar",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "RPB509",
        nombre: "HISTORIA DE CHILE Y AMÉRICA CONTEMPORÁNEA Y SU DIDÁCTICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Cartes Miranda Amaranta Francisca",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D33" }
                ]
            },
            {
                id: "2",
                cupos: 4,
                profesor: "Vásquez Bravo Daniela Andrea",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Viernes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            }
        ]
    },
    {
        sigla: "RPB702",
        nombre: "EVALUACIÓN DE LOS APRENDIZAJES EN LENGUAJE Y COMUNICACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Cantarero Rodríguez Mariana",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E80" }
                ]
            },
            {
                id: "2",
                cupos: 10,
                profesor: "González Martínez Víctor Manuel",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "RPB712",
        nombre: "DIDÁCTICA DE LA ORALIDAD",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Jiménez Andrades Claudia",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            },
            {
                id: "2",
                cupos: 20,
                profesor: "Jiménez Andrades Claudia",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B30" }
                ]
            }
        ]
    },
    {
        sigla: "RPB713",
        nombre: "LITERATURA INFANTIL I",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Astudillo .Olivares Richard Patricio",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B31" }
                ]
            },
            {
                id: "2",
                cupos: 20,
                profesor: "Astudillo .Olivares Richard Patricio",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B30" }
                ]
            }
        ]
    },
    {
        sigla: "RPB714",
        nombre: "LENGUAJE ALGEBRAICO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Campos Arenas Evelyn Valeska",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" }
                ]
            },
            {
                id: "2",
                cupos: 23,
                profesor: "Sin asignar",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            }
        ]
    },
    {
        sigla: "RPB715",
        nombre: "TALLER DE DIDÁCTICA I: NÚMEROS",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Alarcón Iturra Ana María",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" }
                ]
            },
            {
                id: "2",
                cupos: 23,
                profesor: "Alcaíno Marín Salvador Alejandro",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B22" }
                ]
            }
        ]
    },
    {
        sigla: "RPB716",
        nombre: "BIOLOGÍA GENERAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Anabalon . Karen",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" }
                ]
            },
            {
                id: "2",
                cupos: 23,
                profesor: "Larraín Flores Jennifer",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            }
        ]
    },
    {
        sigla: "RPB717",
        nombre: "FÍSICA Y ASTRONOMÍA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Vargas Zúñiga Claudio Bastian",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            },
            {
                id: "2",
                cupos: 23,
                profesor: "Vargas Zúñiga Claudio Bastian",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "RPB718",
        nombre: "HISTORIA DE CHILE",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "López Cvitanic Nicolás Francisco",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B22" }
                ]
            }
        ]
    },
    {
        sigla: "RPB719",
        nombre: "HISTORIA DE AMÉRICA Y MUNDIAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Cartes Miranda Amaranta Francisca",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            }
        ]
    },
    {
        sigla: "RPB802",
        nombre: "DIDÁCTICA DE LA ESCRITURA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "González Martínez Víctor Manuel",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            },
            {
                id: "2",
                cupos: 12,
                profesor: "Jiménez Andrades Claudia",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D28" }
                ]
            }
        ]
    },
    {
        sigla: "RPB809",
        nombre: "DIDÁCTICA DE LA GEOGRAFÍA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Miranda Arredondo Paloma Esperanza del P.",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A10" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Miranda Arredondo Paloma Esperanza del P.",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            }
        ]
    },
    {
        sigla: "RPB903",
        nombre: "PROYECTO DE SEMINARIO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Zurita Barria Laura",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" }
                ]
            },
            {
                id: "2",
                cupos: 7,
                profesor: "Villagra Bravo Carolina",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            }
        ]
    },
    {
        sigla: "RPB904",
        nombre: "PRÁCTICA PROFESIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 11,
                profesor: "Carvajal Polanco Isabel Carolina",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 12,
                profesor: "Carvajal Polanco Isabel Carolina",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 3,
                profesor: "Zurita Barria Laura",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            },
            {
                id: "4",
                cupos: 12,
                profesor: "Guzman Michellod Angela Fabiola",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B20" }
                ]
            }
        ]
    },
    {
        sigla: "RPB905",
        nombre: "ESTADISTICA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Campos Arenas Evelyn Valeska",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Campos Arenas Evelyn Valeska",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "RPB906",
        nombre: "TALLER DE DIDÁCTICA III: GEOMETRÍA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Cerda Galaz Luis",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Mancilla Valdovinos Thiare",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "RPB907",
        nombre: "ECOLOGÍA Y MEDIO AMBIENTE",
        secciones: [
            {
                id: "1",
                cupos: 5,
                profesor: "Anabalon . Karen",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B22" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Larraín Flores Jennifer",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            }
        ]
    },
    {
        sigla: "RPB908",
        nombre: "DIDÁCTICA DE LAS CIENCIAS NATURALES II",
        secciones: [
            {
                id: "1",
                cupos: 5,
                profesor: "Reyes Lisoni María Irene",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Carvajal Pizarro Carolina",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D23" }
                ]
            }
        ]
    },
    {
        sigla: "RPB909",
        nombre: "DIDÁCTICA DE LA HISTORIA",
        secciones: [
            {
                id: "1",
                cupos: 6,
                profesor: "Bustos Reyes Carlos Antonio",
                carrera: "031-PEDAGOGÍA EN EDUCACIÓN BÁSICA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Campos Zambrano Annais",
                carrera: "032-PEDAGOGÍA EN EDUCACIÓN BÁSICA (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RPC010",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPC011",
        nombre: "PRACTICA IV",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Gonzalez Riffo Javier Andrés",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPC101",
        nombre: "INTRODUCCIÓN AL ESTUDIO DE LA LENGUA",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Cerro . Andrés",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" }
                ]
            }
        ]
    },
    {
        sigla: "RPC104",
        nombre: "INTRODUCCIÓN A LA LECTURA LITERARIA",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Romero Pérez Juvenal Enrique",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            }
        ]
    },
    {
        sigla: "RPC105",
        nombre: "DESARROLLO DE HABILIDADES COMUNICATIVAS I",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Arevalo Vargas Gabriela",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            }
        ]
    },
    {
        sigla: "RPC106",
        nombre: "LITERATURA MUNDIAL: ANTIGUA Y MEDIEVAL",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Fernández Santibáñez Mauricio Andrés",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            }
        ]
    },
    {
        sigla: "RPC301",
        nombre: "MORFOSINTAXIS I",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Sin asignar",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D22" }
                ]
            }
        ]
    },
    {
        sigla: "RPC305",
        nombre: "LITERATURA MUNDIAL: MODERNA II",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Fernández Santibáñez Mauricio Andrés",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            }
        ]
    },
    {
        sigla: "RPC404",
        nombre: "FUNDAMENTOS DE LA LECTURA CRÍTICA I: NARRATIVA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Molina Olivares Mario Esteban",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RPC505",
        nombre: "COMUNICACIÓN MULTIMODAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Espinoza Díaz Valentina",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            }
        ]
    },
    {
        sigla: "RPC506",
        nombre: "DIDÁCTICA DE LA LENGUA I",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Paris Pozo Carla",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            }
        ]
    },
    {
        sigla: "RPC507",
        nombre: "FUNDAMENTO DE LA LECTURA CRÍTICA II: POESÍA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Fernández Santibáñez Mauricio Andrés",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            }
        ]
    },
    {
        sigla: "RPC508",
        nombre: "ETNOLITERATURAS Y EL PROCESO DE MODERNIDAD EN LATINOAMÉRICA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Romero Pérez Juvenal Enrique",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RPC602",
        nombre: "TIPOLOGÍAS TEXTUALES Y GÉNEROS DISCURSIVOS",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Silva Coñocar Julio Humberto",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B30" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B30" }
                ]
            }
        ]
    },
    {
        sigla: "RPC701",
        nombre: "ANÁLISIS SEMÁNTICO Y PRAGMÁTICO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Gonzalez Riffo Javier Andrés",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" }
                ]
            }
        ]
    },
    {
        sigla: "RPC702",
        nombre: "TALLER DE PRODUCCIÓN ESCRITA INTERMEDIO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Gómez Ortega Pilar Lourdes",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" }
                ]
            }
        ]
    },
    {
        sigla: "RPC703",
        nombre: "ANÁLISIS DE PLANES Y PROGRAMAS DE LENGUA Y LITERATURA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Paris Pozo Carla",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" }
                ]
            }
        ]
    },
    {
        sigla: "RPC704",
        nombre: "LITERATURA CHILENA MODERNA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Alvarado Cornejo Marina de los Angel",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            }
        ]
    },
    {
        sigla: "RPC705",
        nombre: "FUNDAMENTOS DE LA LECTURA CRÍTICA III: TEATRO",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Hernandez Parraguez Carolina Alejandra",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            }
        ]
    },
    {
        sigla: "RPC802",
        nombre: "ÉTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Osorio Riveros Hugo",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            }
        ]
    },
    {
        sigla: "RPC901",
        nombre: "TALLER DE PRODUCCIÓN ESCRITA AVANZADA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Silva Coñocar Julio Humberto",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            }
        ]
    },
    {
        sigla: "RPC902",
        nombre: "PROYECTO DE SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D28" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" }
                ]
            }
        ]
    },
    {
        sigla: "RPC903",
        nombre: "PRÁCTICA III",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Gonzalez Riffo Javier Andrés",
                carrera: "061-PEDAGOGÍA EN CASTELLANO (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPF001",
        nombre: "SEMINARIO DE SÍNTESIS FILOSÓFICA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Osorio Riveros Hugo",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "RPF501",
        nombre: "FILOSOFÍA POLÍTICA II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Bravo Guzmán Ailyn",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            }
        ]
    },
    {
        sigla: "RPF601",
        nombre: "FILOSOFÍA CONTEMPORÁNEA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Valdés Norambuena Cristian Milko",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            }
        ]
    },
    {
        sigla: "RPF701",
        nombre: "FILOSOFÍA DEL ARTE",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Debernardi Carcamo Italo",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "RPF702",
        nombre: "FENOMENOLOGÍA Y HERMENÉUTICA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Valdés Norambuena Cristian Milko",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            }
        ]
    },
    {
        sigla: "RPF703",
        nombre: "DIDÁCTICA DE LA ESPECIALIDAD II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Bravo Guzmán Ailyn",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RPF706",
        nombre: "SEMINARIO RELACIÓN RAZÓN Y FE",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Flores Gonzalez Luis Manuel",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "RPF901",
        nombre: "ÉTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Rodríguez Arratia Nelson Cristian",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I06" }
                ]
            }
        ]
    },
    {
        sigla: "RPF902",
        nombre: "DIDÁCTICA DE LA ESPECIALIDAD III",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Bravo Guzmán Ailyn",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RPF903",
        nombre: "PRÁCTICA PROFESIONAL II",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Osorio Riveros Hugo",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPF904",
        nombre: "SEMINARIO FILOSOFÍA DEL LENGUAJE",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Osorio Riveros Hugo",
                carrera: "121-PEDAGOGÍA EN FILOSOFÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "RPH003",
        nombre: "PRÁCTICA IV",
        secciones: [
            {
                id: "1",
                cupos: 1,
                profesor: "Vásquez Bravo Daniela Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPH004",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 1,
                profesor: "Gatica Araya Paulina Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPH102",
        nombre: "CIUDADANÍA Y VIDA CÍVICA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Contreras Quiroz Natalia Angelica",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            }
        ]
    },
    {
        sigla: "RPH105",
        nombre: "INTRODUCCIÓN A LA GEOGRAFÍA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Gatica Araya Paulina Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D22" }
                ]
            }
        ]
    },
    {
        sigla: "RPH106",
        nombre: "INTRODUCCIÓN A LA HISTORIA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Manríquez Sánchez Karin Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            }
        ]
    },
    {
        sigla: "RPH108",
        nombre: "INTRODUCCIÓN A LAS CIENCIAS SOCIALES",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Arce Argomedo Mauricio Cristóbal",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            }
        ]
    },
    {
        sigla: "RPH304",
        nombre: "GEOGRAFIA AMBIENTAL",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Labbé Céspedes Gricel María",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "RPH307",
        nombre: "HISTORIA INDÍGENA DE CHILE",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Druker Ibañez Sofia Daniela",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            }
        ]
    },
    {
        sigla: "RPH308",
        nombre: "MUNDO MEDIEVAL",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Meneghello Matte Raimundo Guillermo",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "RPH309",
        nombre: "ECONOMÍA Y EDUCACIÓN FINANCIERA",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Arce Argomedo Mauricio Cristóbal",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RPH502",
        nombre: "MUNDO CONTEMPORÁNEO",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Cabrera García Elisa",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            }
        ]
    },
    {
        sigla: "RPH505",
        nombre: "GEOGRAFÍA DE CHILE",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Zambra Álvarez Antonia",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D35" }
                ]
            }
        ]
    },
    {
        sigla: "RPH602",
        nombre: "HISTORIA DE CHILE COLONIAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "López Cvitanic Nicolás Francisco",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E30" }
                ]
            }
        ]
    },
    {
        sigla: "RPH609",
        nombre: "FORMACION CIUDADANA PARA CONTEXTOS ESCOLARES",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Contreras Quiroz Natalia Angelica",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            }
        ]
    },
    {
        sigla: "RPH701",
        nombre: "DIDÁCTICA DE LA GEOGRAFÍA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Arce Argomedo Mauricio Cristóbal",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            }
        ]
    },
    {
        sigla: "RPH702",
        nombre: "HISTORIA DE CHILE SIGLO XIX",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Manríquez Sánchez Karin Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "RPH705",
        nombre: "ROL INTERDISCIPLINARIO DEL PROFESOR DE HISTORIA Y GEOGRAFIA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Druker Ibañez Sofia Daniela",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            }
        ]
    },
    {
        sigla: "RPH706",
        nombre: "FORMACION CIUDADANA PARA LA HISTORIA Y GEOGRAFIA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Vásquez Bravo Daniela Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "RPH804",
        nombre: "ÉTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Bravo Guzmán Ailyn",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RPH901",
        nombre: "SEMINARIO DE INVESTIGACIÓN GEOGRÁFICA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Gatica Araya Paulina Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D28" }
                ]
            },
            {
                id: "2",
                cupos: 10,
                profesor: "Zambra Álvarez Antonia",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I06" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I06" }
                ]
            }
        ]
    },
    {
        sigla: "RPH902",
        nombre: "SEMINARIO DE INVESTIGACIÓN HISTÓRICA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "López Cvitanic Nicolás Francisco",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            },
            {
                id: "2",
                cupos: 10,
                profesor: "Manríquez Sánchez Karin Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" }
                ]
            }
        ]
    },
    {
        sigla: "RPH903",
        nombre: "PRÁCTICA IV",
        secciones: [
            {
                id: "5",
                cupos: 3,
                profesor: "Rivera Urbina Lidia Patricia",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPH905",
        nombre: "DISEÑO DE PROYECTOS DE INVESTIGACION EDUCATIVOS Y CULTURALES",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Díaz Zúñiga Francisca Carolina",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B31" }
                ]
            }
        ]
    },
    {
        sigla: "RPH906",
        nombre: "PRACTICA III",
        secciones: [
            {
                id: "1",
                cupos: 2,
                profesor: "Vásquez Bravo Daniela Andrea",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 2,
                profesor: "Contreras Quiroz Natalia Angelica",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 4,
                profesor: "Peñaloza Conejeros Sebastian",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "4",
                cupos: 3,
                profesor: "Padilla Gormaz Catalina Antonieta",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "5",
                cupos: 3,
                profesor: "Rivera Urbina Lidia Patricia",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "6",
                cupos: 4,
                profesor: "Arce Argomedo Mauricio Cristóbal",
                carrera: "071-PEDAGOGÍA EN HISTORIA Y GEOGRAFÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPI001",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 4,
                profesor: "Irizar Santander Arantxa Amaia",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPI002",
        nombre: "PRÁCTICA PROFESIONAL II: ENSEÑANZA MEDIA",
        secciones: [
            {
                id: "1",
                cupos: 4,
                profesor: "Castillo Tangol Marco Antonio",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPI701",
        nombre: "INGLÉS VII",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Irizar Santander Arantxa Amaia",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            }
        ]
    },
    {
        sigla: "RPI704",
        nombre: "METODOLOGÍA DE LA ENSEÑANZA DEL INGLÉS PARA ADOLESCENTES",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Rodríguez Pacheco Maricel del Rosario",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E80" }
                ]
            }
        ]
    },
    {
        sigla: "RPI705",
        nombre: "GRAMÁTICA APLICADA VII",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "RPI706",
        nombre: "LITERATURA DEL MUNDO ANGLOPARLANTE",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Knipp Silva Rocío Andrea",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            }
        ]
    },
    {
        sigla: "RPI707",
        nombre: "EVALUACIÓN Y ANÁLISIS DE DATOS PARA EL APRENDIZAJE DE INGLÉS",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Rodríguez Pacheco Maricel del Rosario",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            }
        ]
    },
    {
        sigla: "RPI902",
        nombre: "TICS Y LA ENSEÑANZA DE LA LENGUA INGLESA",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Castillo Tangol Marco Antonio",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E41" }
                ]
            }
        ]
    },
    {
        sigla: "RPI903",
        nombre: "ÉTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 40,
                profesor: "Bravo Guzmán Ailyn",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            }
        ]
    },
    {
        sigla: "RPI904",
        nombre: "PRÁCTICA PROFESIONAL I: ENSEÑANZA BÁSICA",
        secciones: [
            {
                id: "1",
                cupos: 8,
                profesor: "Castillo Tangol Marco Antonio",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 8,
                profesor: "Valenzuela Pérez Gabriel Antonio",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 8,
                profesor: "Sin asignar",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPI905",
        nombre: "INVESTIGACIÓN EN LA ENSEÑANZA DE INGLÉS COMO LENGUA EXTRANJERA EN EL AULA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Irizar Santander Arantxa Amaia",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B31" }
                ]
            },
            {
                id: "2",
                cupos: 20,
                profesor: "Irizar Santander Arantxa Amaia",
                carrera: "101-PEDAGOGÍA EN INGLÉS (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RPS001",
        nombre: "PRÁCTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RPS102",
        nombre: "FUNDAMENTOS FILOSÓFICOS DE LA PSICOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Narváez León Angelo Antonio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E81-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Lorca Leiva Jorge",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E60-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Herrera Toledo Claudio Santos",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "San Isidro-I09-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Lorca Leiva Jorge",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-D21-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Herrera Toledo Claudio Santos",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I09" }
                ]
            },
            {
                id: "6",
                cupos: 45,
                profesor: "Vargas Muñoz Roberto Andrés",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "AYUDANTÍA", sala: "Casa Central-D10-A" }
                ]
            },
            {
                id: "7",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E60-A" }
                ]
            },
            {
                id: "8",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E71-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS103",
        nombre: "HISTORIA DE LA PSICOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Aliaga Quintana Javier Antonio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "AYUDANTÍA", sala: "Carmen 350-E62-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E42-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E82-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E51-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Aliaga Quintana Javier Antonio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "San Isidro-I10-A" }
                ]
            },
            {
                id: "6",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 340-SSH-A" }
                ]
            },
            {
                id: "7",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E52-A" }
                ]
            },
            {
                id: "8",
                cupos: 45,
                profesor: "Acevedo Andrade Andrea Paz Ximena",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-D10-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS104",
        nombre: "PROCESOS PSICOLÓGICOS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E82-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E60-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E72-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Nuño Vásquez Sergio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E51-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Nuño Vásquez Sergio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-C32-A" }
                ]
            },
            {
                id: "6",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-C34-A" }
                ]
            },
            {
                id: "7",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E70-A" }
                ]
            },
            {
                id: "8",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "AYUDANTÍA", sala: "Carmen 350-E62-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS105",
        nombre: "PSICOBIOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sanchez Torres Jessica",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E70" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sanchez Torres Jessica",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E61" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E61" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sanchez Torres Jessica",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E51" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C34" }
                ]
            },
            {
                id: "6",
                cupos: 45,
                profesor: "Sanchez Torres Jessica",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E51" }
                ]
            },
            {
                id: "7",
                cupos: 45,
                profesor: "Armijo Lopez Javiera",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I10" }
                ]
            },
            {
                id: "8",
                cupos: 45,
                profesor: "Armijo Lopez Javiera",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-AUD" }
                ]
            },
            {
                id: "9",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I07" }
                ]
            }
        ]
    },
    {
        sigla: "RPS106",
        nombre: "TALLER DE INTRODUCCIÓN A LA FORMACIÓN EN PSICOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E30" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Lorca Leiva Jorge",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A10" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Salamanca Salucci Luis Marcelo",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            },
            {
                id: "4",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            },
            {
                id: "5",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A10" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            },
            {
                id: "6",
                cupos: 15,
                profesor: "Lorca Leiva Jorge",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            },
            {
                id: "7",
                cupos: 15,
                profesor: "Faúndez Cid Christopher Steven",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A10" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            },
            {
                id: "8",
                cupos: 15,
                profesor: "Faúndez Cid Christopher Steven",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E63" }
                ]
            },
            {
                id: "9",
                cupos: 15,
                profesor: "Márquez Silva Álvaro Ignacio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            },
            {
                id: "10",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            },
            {
                id: "11",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            },
            {
                id: "12",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D28" }
                ]
            },
            {
                id: "13",
                cupos: 15,
                profesor: "Faúndez Cid Christopher Steven",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            },
            {
                id: "14",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D38" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D38" }
                ]
            },
            {
                id: "15",
                cupos: 15,
                profesor: "Salamanca Salucci Luis Marcelo",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            },
            {
                id: "16",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            },
            {
                id: "17",
                cupos: 15,
                profesor: "Sepulveda Espinosa Daniela Paz",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            },
            {
                id: "18",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            },
            {
                id: "19",
                cupos: 18,
                profesor: "Acevedo Andrade Andrea Paz Ximena",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D22" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D22" }
                ]
            },
            {
                id: "20",
                cupos: 18,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            }
        ]
    },
    {
        sigla: "RPS301",
        nombre: "CICLO VITAL II",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Arriagada Saffie Paulina Fernanda",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I08" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "San Isidro-I08-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Aliaga Quintana Javier Antonio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "San Isidro-I07-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-D11-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E71-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Arriagada Saffie Paulina Fernanda",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "AYUDANTÍA", sala: "San Isidro-I10-A" }
                ]
            },
            {
                id: "6",
                cupos: 45,
                profesor: "Acevedo Andrade Andrea Paz Ximena",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "San Isidro-AUD-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS303",
        nombre: "TALLER DE RELACIONES HUMANAS I",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B22" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B22" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A10" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A10" }
                ]
            },
            {
                id: "4",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D35" }
                ]
            },
            {
                id: "5",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            },
            {
                id: "6",
                cupos: 15,
                profesor: "Márquez Silva Álvaro Ignacio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I07" }
                ]
            },
            {
                id: "7",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            },
            {
                id: "8",
                cupos: 15,
                profesor: "Acevedo Andrade Andrea Paz Ximena",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            },
            {
                id: "9",
                cupos: 15,
                profesor: "Márquez Silva Álvaro Ignacio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            },
            {
                id: "10",
                cupos: 15,
                profesor: "Ramirez Caviedes Andrea",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D34" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D34" }
                ]
            },
            {
                id: "11",
                cupos: 15,
                profesor: "Jiménez Aguayo Francisco Javier",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B20" }
                ]
            },
            {
                id: "12",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D04" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D04" }
                ]
            },
            {
                id: "13",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            },
            {
                id: "14",
                cupos: 15,
                profesor: "Acevedo Andrade Andrea Paz Ximena",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            },
            {
                id: "15",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" }
                ]
            },
            {
                id: "16",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" }
                ]
            },
            {
                id: "17",
                cupos: 5,
                profesor: "Márquez Silva Álvaro Ignacio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" }
                ]
            },
            {
                id: "18",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" }
                ]
            }
        ]
    },
    {
        sigla: "RPS306",
        nombre: "PSICOLOGÍA SOCIAL COMUNITARIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E71-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Ibarra Bravo Camilo Alejandro",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E62-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-D10-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C34" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E51-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-D11-A" }
                ]
            },
            {
                id: "6",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 340-SC8-A" }
                ]
            },
            {
                id: "7",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "San Isidro-I07-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS307",
        nombre: "MÉTODOS DE INVESTIGACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E51-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-C35-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E82-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 340-SSH-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E62-A" }
                ]
            },
            {
                id: "6",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "San Isidro-I09-A" }
                ]
            },
            {
                id: "7",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E81-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS502",
        nombre: "PSICOLOGÍA COGNITIVA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sepulveda Espinosa Daniela Paz",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E82" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E62" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E62" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            },
            {
                id: "6",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" }
                ]
            }
        ]
    },
    {
        sigla: "RPS503",
        nombre: "PSICOLOGÍA EDUCACIONAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Faúndez Cid Christopher Steven",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "San Isidro-I10-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Herrera Toledo Claudio Santos",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E60-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Navarro Batlle Sergio Hernán",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E50-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Herrera Toledo Claudio Santos",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-AUD" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "San Isidro-AUD-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Bórquez González Mabel de las Violetas",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E80" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E80-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS504",
        nombre: "PSICOLOGÍA PSICOANALÍTICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Soca . Juan José",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E82" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Aliaga Quintana Javier Antonio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I07" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E72" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E72" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E42" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D10" }
                ]
            }
        ]
    },
    {
        sigla: "RPS505",
        nombre: "PSICOPATOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Cobian Soto Nicolás Alejandro",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E81-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Rojas Espínola Katherin Elizabeth",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-C35-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Arriagada Saffie Paulina Fernanda",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 340-SSH-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Ribes Ramos Camila Aracheli",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E42" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E42-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-C35-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS506",
        nombre: "TALLER PSICODIAGNÓSTICO Y TÉCNICAS DE EVALUACIÓN COGNITIVA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Jiménez Aguayo Francisco Javier",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D33" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D33" }
                ]
            },
            {
                id: "4",
                cupos: 15,
                profesor: "Jiménez Aguayo Francisco Javier",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D35" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D35" }
                ]
            },
            {
                id: "5",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            },
            {
                id: "6",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            },
            {
                id: "7",
                cupos: 18,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D25" }
                ]
            },
            {
                id: "8",
                cupos: 15,
                profesor: "Jiménez Aguayo Francisco Javier",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            },
            {
                id: "9",
                cupos: 15,
                profesor: "Arredondo Bravo Tabita Raquel",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" }
                ]
            },
            {
                id: "10",
                cupos: 15,
                profesor: "Arredondo Bravo Tabita Raquel",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" }
                ]
            },
            {
                id: "11",
                cupos: 15,
                profesor: "Araya Domínguez Jennyfer Ivette",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" }
                ]
            },
            {
                id: "12",
                cupos: 15,
                profesor: "Maolchatha Hernández Pablo Ignacio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" }
                ]
            },
            {
                id: "13",
                cupos: 15,
                profesor: "Maolchatha Hernández Pablo Ignacio",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "RPS507",
        nombre: "METODOLOGÍAS DE INVESTIGACIÓN CUALITATIVA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E52-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E81-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E82-A" }
                ]
            },
            {
                id: "4",
                cupos: 45,
                profesor: "Palma Flores Evelyn Geraldine",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 340-SSH-A" }
                ]
            },
            {
                id: "5",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E63-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS701",
        nombre: "ESTRATEGIAS DE ANÁLISIS DE DATOS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I07" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "San Isidro-I07-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-D23-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sanhueza Muñoz Germán Oliver",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E60" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E60-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS702",
        nombre: "INTERVENCIONES ORGANIZACIONALES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sepulveda Espinosa Daniela Paz",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Garretón Labbe Hernán Agustín",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E81" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Vera Montoya María Pilar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E52" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E52" }
                ]
            }
        ]
    },
    {
        sigla: "RPS703",
        nombre: "INTRODUCCIÓN A LA PSICOTERAPIA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Cobian Soto Nicolás Alejandro",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D10" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-D10-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Arriagada Saffie Paulina Fernanda",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 340-SSH-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E82" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 350-E82-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS705",
        nombre: "TALLER DE INVESTIGACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Álvarez Lerzundi Marcel Alexander",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-C35-A" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Álvarez Lerzundi Marcel Alexander",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D21" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-D21-A" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Rojas Espínola Katherin Elizabeth",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC5" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 340-SC5-A" }
                ]
            },
            {
                id: "4",
                cupos: 15,
                profesor: "Ascencio Garrido Carlos Alberto",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-A30-A" }
                ]
            },
            {
                id: "5",
                cupos: 15,
                profesor: "Ascencio Garrido Carlos Alberto",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Casa Central-D28-A" }
                ]
            },
            {
                id: "6",
                cupos: 15,
                profesor: "Fernández Moreno Paulina Eugenia",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC7" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "AYUDANTÍA", sala: "Carmen 340-SC7-A" }
                ]
            },
            {
                id: "7",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "AYUDANTÍA", sala: "Casa Central-D26-A" }
                ]
            },
            {
                id: "8",
                cupos: 15,
                profesor: "Flores Zúñiga Paula Denisse",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 340-SC8-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS901",
        nombre: "DESARROLLO DE COMPETENCIAS PARA LA PRÁCTICA E INSERCIÓN LABORAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "San Isidro-I10" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 340-SSH-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Robles Sanzana Juan Francisco",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E81" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E81-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Vera Montoya María Pilar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E51" },
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E51-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS905",
        nombre: "TALLER DE AUTOCUIDADO Y CUIDADO DE EQUIPOS.",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Ramirez Caviedes Andrea",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D31" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D31" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Masson Manríquez Carolina Patricia",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D23" }
                ]
            },
            {
                id: "4",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            },
            {
                id: "5",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D36" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D36" }
                ]
            },
            {
                id: "6",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" }
                ]
            },
            {
                id: "7",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            }
        ]
    },
    {
        sigla: "RPS906",
        nombre: "TALLER DE HABILIDADES DE ENTREVISTA",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Fernández Moreno Paulina Eugenia",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Casa Central-C01-A" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Bórquez González Mabel de las Violetas",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-C01-A" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Bórquez González Mabel de las Violetas",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-C01-A" }
                ]
            },
            {
                id: "4",
                cupos: 15,
                profesor: "Fernández Moreno Paulina Eugenia",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "AYUDANTÍA", sala: "Casa Central-D11-A" }
                ]
            },
            {
                id: "5",
                cupos: 15,
                profesor: "Lertora López María Angela",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-C01-A" }
                ]
            },
            {
                id: "6",
                cupos: 15,
                profesor: "Lertora López María Angela",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-C01-A" }
                ]
            },
            {
                id: "7",
                cupos: 15,
                profesor: "Rojas Espínola Katherin Elizabeth",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C01" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Casa Central-C01-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS907",
        nombre: "INTERVENCION PSICOSOCIAL PARA LA INNOVACION",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 340-SSH-A" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Salamanca Salucci Luis Marcelo",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E71" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "AYUDANTÍA", sala: "Carmen 350-E71-A" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "AYUDANTÍA", sala: "Carmen 340-SSH-A" }
                ]
            }
        ]
    },
    {
        sigla: "RPS908",
        nombre: "EVALUACIÓN DE PROYECTOS E INTERVENCIONES",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SSH" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "221-PSICOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E50" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E50" }
                ]
            }
        ]
    },
    {
        sigla: "RSO402",
        nombre: "ESTRATIFICACIÓN Y DINÁMICAS DE LAS SOCIEDAD CHILENA",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Olivera Zúñiga Patricio Ricardo",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" },
                    { dia: "Viernes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 340-SC6" }
                ]
            }
        ]
    },
    {
        sigla: "RSO506",
        nombre: "INVESTIGACIÓN SOCIAL IV: ANALISIS MULTIVARIADO",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Olivera Zúñiga Patricio Ricardo",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E53" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "AYUDANTÍA", sala: "Carmen 340-SC5-A" }
                ]
            }
        ]
    },
    {
        sigla: "RSO507",
        nombre: "TALLER I: CIUDAD, MIGRACION, GENERO",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Correa Téllez Josefina Ignacia",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "RSO509",
        nombre: "ÉTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Ortega Gonzalez Diosnara",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E63" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E63" }
                ]
            }
        ]
    },
    {
        sigla: "RSO510",
        nombre: "SOCIOLOGÍA DE GÉNERO",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Correa Téllez Josefina Ignacia",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B31" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B20" }
                ]
            }
        ]
    },
    {
        sigla: "RSO703",
        nombre: "GESTIÓN DE LA INFORMACIÓN",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Massa Slimming Sebastian",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "RSO707",
        nombre: "PLANIFICACION SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Navarro Inostroza Patricio",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            }
        ]
    },
    {
        sigla: "RSO708",
        nombre: "INTERVENCION SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Ortega Gonzalez Diosnara",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            }
        ]
    },
    {
        sigla: "RSO709",
        nombre: "TALLER II: ACTORES SOCIALES",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Pineda Torres Manuel Felipe",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D28" }
                ]
            }
        ]
    },
    {
        sigla: "RSO710",
        nombre: "POLITICAS DE DESARROLLO Y TERRITORIO",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Aravena Carrasco José Antonio",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            }
        ]
    },
    {
        sigla: "RSO903",
        nombre: "SEMINARIO DE GRADO II",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Rivera Soto José Antonio",
                carrera: "201-SOCIOLOGÍA (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RTP101",
        nombre: "DISEÑO CURRICULAR PARA LA FORMACIÓN CON ENFOQUE EN COMPETENCIAS",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Salvo Miranda Fernando",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D37" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D37" }
                ]
            }
        ]
    },
    {
        sigla: "RTP102",
        nombre: "NUEVAS TECNOLOGIAS Y AMBIENTES DE APRENDIZAJES",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Aracena . Carolina",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A31" }
                ]
            }
        ]
    },
    {
        sigla: "RTP103",
        nombre: "FORMACIÓN Y VINCULACIÓN CON LA EMPRESA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Villaseca Díaz Marta Magaly",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            }
        ]
    },
    {
        sigla: "RTP301",
        nombre: "DIDÁCICA PARA LA EDUCACIÓN TÉCNICA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Bobadilla Retamales Claudio Laurencio",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            }
        ]
    },
    {
        sigla: "RTP302",
        nombre: "ACTUALIZACIÓN TECNOLÓGICA DE LA ESPECIALIDAD",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Morales Pezoa Manuel",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            }
        ]
    },
    {
        sigla: "RTP303",
        nombre: "PASANTÍA TECNOLÓGICA EN LA EMPRESA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Vidal Muñoz Erick Edgardo",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-A32" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-A32" }
                ]
            }
        ]
    },
    {
        sigla: "RTP404",
        nombre: "SEMINARIO DE GRADO",
        secciones: [
            {
                id: "1",
                cupos: 10,
                profesor: "Sin asignar",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RTP405",
        nombre: "PRACTICA PROFESIONAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Sin asignar",
                carrera: "312-PEDAGOGÍA EN EDUCACIÓN TÉCNICA Y FORMACIÓN PROFESIONAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RTS005",
        nombre: "PRÁCTICA PROFESIONAL II",
        secciones: [
            {
                id: "1",
                cupos: 44,
                profesor: "Hernández Fernández Vivian Ingrid",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RTS101",
        nombre: "CONSTRUCCIÓN HISTÓRICA DEL TRABAJO SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Rodríguez Llona María Angélica",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Aguayo Cuevas Cecilia Pilar",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D41" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D41" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Sin asignar",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Miércoles", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            }
        ]
    },
    {
        sigla: "RTS103",
        nombre: "HISTORIA SOCIAL Y POLÍTICA DE CHILE",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Olguín Tenorio Miriam Elcira",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E30" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Celis Valderrama Nicolas Guillermo",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D01" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D01" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Manríquez Sánchez Karin Andrea",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Jueves", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            }
        ]
    },
    {
        sigla: "RTS104",
        nombre: "FILOSOFÍA Y TRABAJO SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Vargas Muñoz Roberto Andrés",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D42" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D42" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Ruz Escobar Catalina",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D27" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D27" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Cea Cea Alex Rubén",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            }
        ]
    },
    {
        sigla: "RTS106",
        nombre: "CULTURA Y VIDA COTIDIANA",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Bello Rojas Daniela",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Pérez Hernández Iván Erich Kyle",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E70" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E70" }
                ]
            },
            {
                id: "3",
                cupos: 40,
                profesor: "Bello Rojas Daniela",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            }
        ]
    },
    {
        sigla: "RTS107",
        nombre: "TALLER DE INTRODUCCION AL TRABAJO SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Navarro Young Margarita Carolina",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-A30" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A30" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Rodríguez Llona María Angélica",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D28" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Verdugo Bonvallet Verónica de las Mercedes",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B20" }
                ]
            },
            {
                id: "4",
                cupos: 15,
                profesor: "del Canto Fernández Ruth Alejandra",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            },
            {
                id: "5",
                cupos: 15,
                profesor: "Paredes Garcés Julio Cristian",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Viernes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C35" },
                    { dia: "Viernes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-C35" }
                ]
            },
            {
                id: "6",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Sábado", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "RTS301",
        nombre: "TRABAJO SOCIAL CON SUJETOS Y FAMILIAS",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Saldías Guerra Paulina Andrea",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D23" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Zabala Rubilar María Isabel",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D33" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D33" }
                ]
            },
            {
                id: "3",
                cupos: 20,
                profesor: "Sin asignar",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Lunes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-B32" },
                    { dia: "Jueves", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-B32" }
                ]
            }
        ]
    },
    {
        sigla: "RTS303",
        nombre: "PROBLEMAS Y POLÍTICAS SOCIALES",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Vásquez Donoso María Isabel Patricia",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D12" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D12" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Verdugo Bonvallet Verónica de las Mercedes",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            },
            {
                id: "3",
                cupos: 20,
                profesor: "Arredondo Barrios Juan Gilberto",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            }
        ]
    },
    {
        sigla: "RTS304",
        nombre: "TEORÍAS SOCIOLÓGICAS I",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Bello Rojas Daniela",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-B20" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-B20" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Ortega Gonzalez Diosnara",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D03" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D03" }
                ]
            },
            {
                id: "3",
                cupos: 20,
                profesor: "Schlack Soto Miguel Felipe",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            }
        ]
    },
    {
        sigla: "RTS307",
        nombre: "PLANIFICACIÓN DE LA INTERVENCIÓN SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Contreras Duarte Ana María",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D24" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D24" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "San Isidro-I09" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "San Isidro-I09" }
                ]
            },
            {
                id: "3",
                cupos: 20,
                profesor: "González Flores Ana María",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C30" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C30" }
                ]
            }
        ]
    },
    {
        sigla: "RTS308",
        nombre: "TALLER DE HERRAMIENTAS PARA EL LEVANTAMIENTO Y REGISTRO DE LA INFORMACIÓN SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 15,
                profesor: "Saldías Guerra Paulina Andrea",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D28" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-D28" }
                ]
            },
            {
                id: "2",
                cupos: 15,
                profesor: "Navarro Young Margarita Carolina",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 340-SC8" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Campos Vadell Lorena",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E40" }
                ]
            },
            {
                id: "4",
                cupos: 15,
                profesor: "Covarrubias Valenzuela Hugo Fernando",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            },
            {
                id: "5",
                cupos: 15,
                profesor: "Campos Vadell Lorena",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Martes", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Miércoles", inicio: "21:50", fin: "22:30", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            }
        ]
    },
    {
        sigla: "RTS405",
        nombre: "CONSTRUCCIÓN DE CONOCIMIENTO PARA LA INTERVENCIÓN SOCIAL: APROXIMACIÓN CUALITATIVA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Pineda Torres Manuel Felipe",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            },
            {
                id: "2",
                cupos: 20,
                profesor: "Olivera Zúñiga Patricio Ricardo",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D23" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-D23" }
                ]
            },
            {
                id: "3",
                cupos: 20,
                profesor: "Varela Reyes Juan Bautista",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C31" },
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-C31" }
                ]
            }
        ]
    },
    {
        sigla: "RTS501",
        nombre: "JUSTICIA SOCIAL Y DERECHOS HUMANOS",
        secciones: [
            {
                id: "1",
                cupos: 35,
                profesor: "Ruz Escobar Catalina",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            },
            {
                id: "2",
                cupos: 35,
                profesor: "Ruz Escobar Catalina",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            },
            {
                id: "3",
                cupos: 20,
                profesor: "Sin asignar",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D11" },
                    { dia: "Viernes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D11" }
                ]
            }
        ]
    },
    {
        sigla: "RTS505",
        nombre: "ESTADÍSTICA",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "Pineda Torres Manuel Felipe",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A33" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A33" }
                ]
            },
            {
                id: "3",
                cupos: 20,
                profesor: "Vidal Muñoz Erick Edgardo",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Viernes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Viernes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-LDB" },
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-LDB" }
                ]
            }
        ]
    },
    {
        sigla: "RTS506",
        nombre: "PRÁCTICA DE INTERVENCIÓN SOCIAL I",
        secciones: [
            {
                id: "1",
                cupos: 8,
                profesor: "Contreras Duarte Ana María",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 8,
                profesor: "Navarro Young Margarita Carolina",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 8,
                profesor: "Díaz Letelier María Luisa",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "4",
                cupos: 8,
                profesor: "Hevia Díaz Solange Margarita",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "5",
                cupos: 8,
                profesor: "Díaz Letelier María Luisa",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "6",
                cupos: 8,
                profesor: "Hevia Díaz Solange Margarita",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "7",
                cupos: 15,
                profesor: "del Canto Fernández Ruth Alejandra",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "8",
                cupos: 15,
                profesor: "Muñoz Muñoz María Angela",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "9",
                cupos: 15,
                profesor: "Inostroza Quintana Cristián Esteban",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RTS601",
        nombre: "ÉTICA PROFESIONAL DEL TRABAJO SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 20,
                profesor: "López Donoso Claudia Nicole",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C23" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C23" }
                ]
            },
            {
                id: "2",
                cupos: 20,
                profesor: "Paiva Soares Karla Georgia",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D13" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D13" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "López Donoso Claudia Nicole",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D39" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D39" }
                ]
            }
        ]
    },
    {
        sigla: "RTS701",
        nombre: "DERECHO DEL TRABAJO Y SEGURIDAD SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 30,
                profesor: "Sin asignar",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Carmen 350-E30" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Carmen 350-E30" }
                ]
            },
            {
                id: "2",
                cupos: 30,
                profesor: "Rodríguez Soza Joaquín",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            },
            {
                id: "3",
                cupos: 30,
                profesor: "Rodríguez Soza Joaquín",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Jueves", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Jueves", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D25" }
                ]
            }
        ]
    },
    {
        sigla: "RTS702",
        nombre: "LEGISLACIÓN Y FAMILIA",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Mondaca Meneses Alejandra",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Carmen 350-E40" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Carmen 350-E40" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Mondaca Meneses Alejandra",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Casa Central-D25" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-D25" }
                ]
            },
            {
                id: "3",
                cupos: 25,
                profesor: "Marín Avendaño Yanina",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Miércoles", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-D26" },
                    { dia: "Miércoles", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-D26" }
                ]
            }
        ]
    },
    {
        sigla: "RTS703",
        nombre: "TRABAJO FINAL DE GRADUACIÓN I",
        secciones: [
            {
                id: "1",
                cupos: 70,
                profesor: "Verdugo Bonvallet Verónica de las Mercedes",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 30,
                profesor: "Verdugo Bonvallet Verónica de las Mercedes",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "13:00", fin: "14:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "RTS704",
        nombre: "ANÁLISIS DE DATOS",
        secciones: [
            {
                id: "1",
                cupos: 25,
                profesor: "Carmona Bustamante Alexis Daniel",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A31" },
                    { dia: "Miércoles", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A31" }
                ]
            },
            {
                id: "2",
                cupos: 25,
                profesor: "Carmona Bustamante Alexis Daniel",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-A41" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-A41" }
                ]
            },
            {
                id: "3",
                cupos: 25,
                profesor: "Carmona Bustamante Alexis Daniel",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Martes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-B21" },
                    { dia: "Martes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-B21" }
                ]
            }
        ]
    },
    {
        sigla: "RTS901",
        nombre: "TRABAJO SOCIAL E INTERCULTURALIDAD",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Aguayo Cuevas Cecilia Pilar",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-D32" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-D32" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Campos Vadell Lorena",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Casa Central-C33" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Casa Central-C33" }
                ]
            },
            {
                id: "3",
                cupos: 45,
                profesor: "Paredes Garcés Julio Cristian",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Lunes", inicio: "18:50", fin: "20:10", tipo: "CÁTEDRA", sala: "Casa Central-C32" },
                    { dia: "Lunes", inicio: "20:20", fin: "21:40", tipo: "CÁTEDRA", sala: "Casa Central-C32" }
                ]
            }
        ]
    },
    {
        sigla: "RTS904",
        nombre: "PRÁCTICA PROFESIONAL I",
        secciones: [
            {
                id: "1",
                cupos: 8,
                profesor: "Contreras Duarte Ana María",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "2",
                cupos: 8,
                profesor: "Díaz Letelier María Luisa",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "3",
                cupos: 8,
                profesor: "Susaeta Racero Yolanda",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "4",
                cupos: 8,
                profesor: "Flores Cáceres Tito Roberto",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "5",
                cupos: 8,
                profesor: "Erices Riquelme Samuel Edgardo",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "6",
                cupos: 8,
                profesor: "del Canto Fernández Ruth Alejandra",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "7",
                cupos: 8,
                profesor: "del Canto Fernández Ruth Alejandra",
                carrera: "151-TRABAJO SOCIAL (DIURNA)",
                horario: [
                    { dia: "Sábado", inicio: "11:30", fin: "12:50", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "8",
                cupos: 9,
                profesor: "Pizarro Cabrera Carlos Alberto",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            },
            {
                id: "9",
                cupos: 9,
                profesor: "del Canto Fernández Ruth Alejandra",
                carrera: "152-TRABAJO SOCIAL (VESPERTINA)",
                horario: [
                    { dia: "Sábado", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Casa Central-TER" }
                ]
            }
        ]
    },
    {
        sigla: "TOC101",
        nombre: "INTRODUCCIÓN A LA TERAPIA OCUPACIONAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Vergara Troncoso Litzy Andrea",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LA4" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LA4" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Viernes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LF6" },
                    { dia: "Viernes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LF6" }
                ]
            }
        ]
    },
    {
        sigla: "TOC102",
        nombre: "BIOLOGÍA CELULAR",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA1" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" }
                ]
            },
            {
                id: "3",
                cupos: 25,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD0" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS1" }
                ]
            }
        ]
    },
    {
        sigla: "TOC103",
        nombre: "MORFOLOGÍA Y ANATOMÍA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Aravena Lainez Jesús Ignacio",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LD2" },
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS4" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Aravena Lainez Jesús Ignacio",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LC4" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" }
                ]
            },
            {
                id: "3",
                cupos: 15,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA4" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LS3" }
                ]
            }
        ]
    },
    {
        sigla: "TOC104",
        nombre: "MATEMÁTICA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF1" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LA7" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LD0" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LT1" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "LABORATORIO", sala: "Lo Cañas-LT1" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LT1" }
                ]
            },
            {
                id: "3",
                cupos: 28,
                profesor: "Aranda Alba María Elena",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LF2" },
                    { dia: "Lunes", inicio: "16:50", fin: "18:10", tipo: "LABORATORIO", sala: "Lo Cañas-LC7" },
                    { dia: "Viernes", inicio: "15:20", fin: "16:40", tipo: "LABORATORIO", sala: "Lo Cañas-LF1" }
                ]
            }
        ]
    },
    {
        sigla: "TOC105",
        nombre: "ANTROPOLOGÍA SOCIAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Espinoza Villarroel Felipe",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Martes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LF6" },
                    { dia: "Martes", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LA6" },
                    { dia: "Martes", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LA6" }
                ]
            },
            {
                id: "2",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LA2" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "LABORATORIO", sala: "Lo Cañas-LA2" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "LABORATORIO", sala: "Lo Cañas-LA2" }
                ]
            }
        ]
    },
    {
        sigla: "TOC301",
        nombre: "MODELOS DE INTERVENCIÓN Y MARCOS DE REFERENCIA I",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Pavez Álvarez Cristal Makarena",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Miércoles", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Miércoles", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Miércoles", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LD3" },
                    { dia: "Miércoles", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LD3" }
                ]
            }
        ]
    },
    {
        sigla: "TOC302",
        nombre: "FISIOPATALOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Barahona Videla Cristian Marcelo",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Lunes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Lunes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LC7" },
                    { dia: "Lunes", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LC7" },
                    { dia: "Lunes", inicio: "13:00", fin: "14:20", tipo: "TALLER", sala: "Lo Cañas-LC7" }
                ]
            }
        ]
    },
    {
        sigla: "TOC303",
        nombre: "PRIMEROS AUXILIOS",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Jueves", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Jueves", inicio: "10:00", fin: "11:20", tipo: "TALLER", sala: "Lo Cañas-LS7" },
                    { dia: "Jueves", inicio: "11:30", fin: "12:50", tipo: "TALLER", sala: "Lo Cañas-LS7" }
                ]
            }
        ]
    },
    {
        sigla: "TOC304",
        nombre: "SALUD PÚBLICA Y EPIDEMIOLOGÍA",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Viernes", inicio: "08:30", fin: "09:50", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" },
                    { dia: "Viernes", inicio: "10:00", fin: "11:20", tipo: "CÁTEDRA", sala: "Lo Cañas-LD3" }
                ]
            }
        ]
    },
    {
        sigla: "TOC305",
        nombre: "CICLO VITAL",
        secciones: [
            {
                id: "1",
                cupos: 45,
                profesor: "Sin asignar",
                carrera: "441-TERAPIA OCUPACIONAL (DIURNA)",
                horario: [
                    { dia: "Martes", inicio: "15:20", fin: "16:40", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Martes", inicio: "16:50", fin: "18:10", tipo: "CÁTEDRA", sala: "Lo Cañas-LA0" },
                    { dia: "Jueves", inicio: "15:20", fin: "16:40", tipo: "TALLER", sala: "Lo Cañas-LF2" },
                    { dia: "Jueves", inicio: "16:50", fin: "18:10", tipo: "TALLER", sala: "Lo Cañas-LF2" }
                ]
            }
        ]
    }
];
