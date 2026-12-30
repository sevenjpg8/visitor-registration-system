# Prueba Técnica FRACTAL

**User:** Anonymous  
**Created:** 12/29/2026 12:38:38  
**Updated:** 12/29/2026 18:48:05  
**Exported:** 12/29/2026 19:16:51  
**Link:** [https://chatgpt.com/c/6b33f01d-f378-83e8-9b24-616e9a573756](https://chatgpt.com/c/6b33f01d-f378-83e8-9b24-616e9a573756)  

## Prompt:
29/12/2026, 12:39:14 p. m.

Empecemos el proyecto analizando el documento, dame toda la información, condiciones y demas

[Attachment: DTP-L0_Registro-Basico_ES(1).pdf]

## Response:
29/12/2026, 12:39:15 p. m. · gpt-6-mini

# Análisis completo del proyecto - Fractal DTP-L0-2026

He revisado las 5 páginas del documento **DTP-L0 - Registro Básico**, correspondiente al Programa de Entrenamiento para Desarrolladores de Fractal.

Vamos a tratarlo como un proyecto de desarrollo real: primero entenderemos qué debemos construir, después definiremos la arquitectura, el modelo de datos y finalmente implementaremos cada componente.

Hay algo importante desde el principio: **no se trata solamente de hacer un formulario que guarde datos**\. El reto evalúa que puedas construir, conectar, desplegar y explicar una aplicación Full Stack completa.

**Información del reto** (Nivel 0)

# Registro Básico

Código

**DTP-L0-2026**

Cohorte

**2026**

Puntuación máxima

**100 puntos**

Nota mínima

**70 puntos**

Duración prevista

**2 días**

Despliegue

**Obligatorio**

Fuente: portada y páginas 3-5 del documento.

## 1\. ¿Qué vamos a construir?

### Contexto del negocio

El documento plantea una situación sencilla\:

Una sucursal necesita reemplazar su cuaderno físico por una aplicación que permita registrar las visitas de sus clientes.

Actualmente, una persona podría anotar manualmente\:

- Quién ingresó.
- Su número de documento.
- El motivo de su visita.
- La hora en que ingresó.

La aplicación debe digitalizar este proceso.

### Funcionamiento esperado
[![Un sistema de registro para obtener una recepción digital moderna | Ordil](https://images.openai.com/static-rsc-4/rU7xYuwGf-WiRhbqHzz2LJ7eEhh_aqviNEPtF-lXDQ2AZo8t2b4iMhHTUhydHj6PthUGcluRRwVzmEHuELluxfASBsWUIADDlzFhtjkMJ6cRUYvLWgghzw87JSP5IqONCl8T5quM_rE7g9vfkbe83nbLOkiSmSfsP29bYMbsCuf8GbT09ZhLqrI1s-i87lKP?purpose=fullsize)](https://www.linkedin.com/posts/ordilsolution_un-sistema-de-registro-para-obtener-una-recepci%C3%B3n-activity-6465678105217429504-r2Qa)

El prototipo de la página 2 muestra dos secciones principales\:

**A. Nueva visita**

Formulario con tres campos\:

1. Nombre completo.
2. Número de documento.
3. Motivo de la visita.

Un botón para guardar el registro.

**B. Visitas de hoy**

Una tabla con los registros realizados durante el día\:

| Columna | Información |
|--------|--------|
| Nombre | Nombre del visitante |
| Documento | Número de identificación |
| Motivo | Razón de la visita |
| Hora | Hora del registro |

El diseño del documento es una referencia visual, no una interfaz obligatoria. Podemos mejorar su experiencia de usuario siempre que conservemos las funcionalidades solicitadas.

### Flujo funcional

1. El operador ingresa a la aplicación.
2. Completa los datos del visitante.
3. Presiona Guardar.
4. El frontend envía los datos al backend.
5. El backend valida la información.
6. El backend ejecuta un procedimiento almacenado.
7. La base de datos guarda el registro.
8. El frontend actualiza la tabla.
9. El operador visualiza las visitas registradas.

---

## 2\. Tecnologías permitidas

Esta sección es importante porque el documento establece explícitamente qué tecnologías podemos utilizar.

| Capa | Tecnologías permitidas |
|--------|--------|
| Frontend | Angular o React |
| Backend | \.NET (C\#) o Python |
| Base de datos | SQL Server o MySQL |
| Despliegue | Railway, AWS o Azure |

**Restricción\:** no aparece Java, Spring Boot, PostgreSQL, Node.js ni Vue entre las tecnologías permitidas.

Por tanto, no debemos asumir que podemos utilizar nuestro stack habitual de Java y PostgreSQL.

### Opciones para el proyecto

**Alternativa A: React + Python + MySQL**

(Mi recomendación inicial)

- Frontend: React.
- Backend: Python con FastAPI.
- Base de datos: MySQL.
- Despliegue: Railway.

Es una combinación que permite separar claramente las responsabilidades y construir una API REST.

---

**Alternativa B: Angular + C\# + SQL Server**

- Frontend: Angular.
- Backend: ASP.NET Core Web API.
- Base de datos: SQL Server.
- Despliegue: Azure o Railway.

Es una alternativa orientada al ecosistema Microsoft.

La elección definitiva la haremos antes de comenzar la implementación.

## 3\. Requerimientos técnicos y puntuación

Esta es la sección más importante para organizar nuestro trabajo. El documento establece 11 requerimientos que suman 100 puntos.

**Distribución de la calificación**

# 100 pts

---

**Puntaje mínimo de aprobación**

# 70/100

### Desglose de cada requerimiento

| Código | Requisito | Puntos |
|--------|--------|--------|
| R0.1 | Formulario y tabla en frontend | 16 |
| R0.2 | API REST: POST y GET | 16 |
| R0.3 | Tabla en BD con marca de tiempo y conexión | 10 |
| R0.4 | Procedimientos almacenados para insertar y listar | 8 |
| R0.5 | Validación de campos vacíos | 6 |
| R0.6 | Diagrama de secuencia | 8 |
| R0.7 | Modelo de datos y tipos | 6 |
| R0.8 | Aplicación desplegada en URL pública | 10 |
| R0.9 | Repositorio público con historial | 8 |
| R0.10 | Buenas prácticas y responsabilidades separadas | 6 |
| R0.11 | README claro, código y commits en inglés | 6 |

**Observaciones importantes\:**

- Frontend y backend representan 32 puntos. No basta con que el formulario se vea bien; debe comunicarse correctamente con la API.
- Base de datos y procedimientos almacenados representan 18 puntos. No podemos reemplazar los procedimientos por consultas SQL directas desde los controladores.
- El despliegue vale 10 puntos. Ejecutar el proyecto solamente en localhost no es suficiente.
- Los diagramas y documentación suman 14 puntos. No son elementos opcionales.

### Bonus de 10 puntos

El documento ofrece hasta 10 puntos adicionales por\:

- CRUD completo: crear, consultar, editar y eliminar registros.
- Buscador simple en la tabla.

Mi recomendación es que primero terminemos todos los requerimientos obligatorios y después implementemos el bonus. No tiene sentido arriesgar los 100 puntos por intentar funcionalidades adicionales antes de tiempo.

---

## 4\. Base de datos: qué necesitamos

El documento solicita una sola tabla para almacenar las visitas.

Propone como ejemplo una entidad llamada `Visita` con estos datos\:

- Nombre.
- Documento.
- Motivo.
- Fecha y hora.

Todavía no especifica los tipos de datos, las longitudes ni los nombres definitivos de las columnas. Eso forma parte de nuestro diseño.

### Modelo de datos propuesto

Esta sería una primera propuesta\:

**Tabla: visits** (Propuesta)

| Campo | Tipo SQL sugerido | Descripción |
|--------|--------|--------|
| id | INT | Identificador |
| full\_name | VARCHAR(150) | Nombre completo |
| document\_number | VARCHAR(20) | Documento |
| visit\_reason | VARCHAR(100) | Motivo |
| created\_at | DATETIME | Fecha y hora |

Diseño preliminar, no una estructura impuesta por Fractal.

Algunas decisiones técnicas\:

1. `id` será la clave primaria y tendrá incremento automático.
2. `document_number` será texto, no un número entero, para conservar posibles ceros iniciales.
3. `created_at` registrará automáticamente la fecha y hora.
4. Los campos obligatorios no aceptarán valores nulos.
5. No necesitamos crear múltiples tablas para este reto.

### Stored Procedures

El requerimiento R0.4 exige dos procedimientos almacenados como mínimo\:

| Procedimiento | Función |
|--------|--------|
| `sp_create_visit` | Insertar una visita |
| `sp_get_visits` | Listar las visitas |

La arquitectura será\:

- El backend recibe la solicitud.
- Valida los datos.
- Ejecuta el procedimiento almacenado correspondiente.
- Recibe el resultado.
- Devuelve una respuesta HTTP.

Esto es importante porque el comité puede revisar el código fuente y comprobar que realmente utilizamos los procedimientos almacenados.

---

## 5\. Arquitectura de la aplicación

La aplicación debe tener responsabilidades separadas.

Esta será nuestra arquitectura conceptual\:

**Frontend - React**

Formulario · Tabla · Validaciones visuales

**API REST - FastAPI**

Endpoints · Validaciones · Lógica de negocio

**MySQL**

Tabla visits · Stored Procedures

### Endpoints previstos

El documento exige expresamente dos operaciones\:

| Método | Endpoint | Función |
|--------|--------|--------|
| POST | `/api/visits` | Registrar visita |
| GET | `/api/visits` | Listar visitas |

Podemos ampliar la API para el bonus\:

| Método | Endpoint | Función |
|--------|--------|--------|
| PUT | `/api/visits/{id}` | Editar visita |
| DELETE | `/api/visits/{id}` | Eliminar visita |

Los dos últimos son propuestas adicionales, no requisitos obligatorios.

### Separación de responsabilidades

Una estructura razonable sería\:

```text
backend/
├── app/
│   ├── main.py
│   ├── routes/
│   │   └── visits.py
│   ├── services/
│   │   └── visit_service.py
│   ├── repositories/
│   │   └── visit_repository.py
│   ├── schemas/
│   │   └── visit_schema.py
│   └── database/
│       └── connection.py
├── sql/
│   └── stored_procedures.sql
└── requirements.txt

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── App.jsx
└── package.json
```

Esta estructura es orientativa. Lo importante es que las rutas no contengan toda la lógica de negocio y que el acceso a datos esté separado.

---

## 6\. Entregables obligatorios

No solamente tenemos que entregar una aplicación. El documento solicita siete artefactos.

| N.º | Entregable | Qué debemos presentar |
|--------|--------|--------|
| 1 | Código fuente | Frontend, backend y procedimientos almacenados en GitHub/GitLab |
| 2 | Aplicación desplegada | URL pública funcional |
| 3 | Mockup | Prototipo de las pantallas |
| 4 | Diagrama de secuencia | Flujo Usuario → Frontend → API → BD |
| 5 | Estructura de datos | Modelo con entidades, campos y relaciones |
| 6 | PROMPTS.md | Prompts utilizados para trabajar con IA, si aplica |
| 7 | README.md | Instrucciones y justificación del stack en inglés |

### Especial atención a PROMPTS.md

Esto tiene implicaciones para nuestra forma de trabajar.

El documento establece que, si utilizamos asistentes de código o servicios de IA, debemos entregar un archivo con todos los prompts utilizados.

Como vamos a trabajar juntos, tendremos que conservar los prompts utilizados durante el desarrollo y documentarlos en ese archivo.

No debemos dejarlo para el último momento.

### README.md

Debe estar en inglés e incluir como mínimo\:

- Descripción del proyecto.
- Tecnologías utilizadas.
- Requisitos previos.
- Instalación.
- Configuración de variables de entorno.
- Ejecución local.
- Justificación del stack.

---

## 7\. Calendario y plazos

El documento establece un calendario bastante exigente: dos días desde la asignación.

| Fase | Actividad | Plazo |
|--------|--------|--------|
| Kick-off | Confirmación del nivel | Día 0 |
| Diseño | Diagrama de secuencia y modelo de datos | Día 1 |
| Avance | Repositorio con núcleo funcional | Día 1 |
| Entrega final | Aplicación desplegada y todos los entregables | Día 2 |

Hay que tener presente que el documento habla de plazos relativos al día de asignación, no de fechas de calendario fijas.

Por tanto, debemos confirmar con el instructor cuál es nuestro Día 0 real y si los plazos siguen siendo los mismos.

---

## 8\. Condiciones de aceptación

Esta sección es crítica porque establece qué debe cumplirse para que el proyecto siquiera pase a calificación.

El documento establece nueve condiciones\:

| Condición | Obligatoria |
|--------|--------|
| Entregar todo antes del Día 2 | Sí |
| Repositorio público y accesible | Sí |
| Aplicación desplegada en URL pública | Sí |
| Proyecto ejecutable localmente siguiendo README | Sí |
| Código, commits, variables y README en inglés | Sí |
| Código fuente de frontend, backend y SP | Sí |
| Prototipo de las pantallas | Sí |
| Archivo PROMPTS.md si se utilizó IA | Sí |
| Formulario guarda y tabla consulta desde BD | Sí |

**Ojo\:** tener el código terminado no significa que el proyecto esté aprobado. Debe estar desplegado, documentado y cumplir todas las condiciones de aceptación.

---

## 9\. Reglas generales de desarrollo

El documento establece cuatro reglas que debemos respetar durante todo el proyecto.

### 9.1 English First

Todo lo siguiente debe estar estrictamente en inglés\:

- Nombres de variables.
- Nombres de funciones.
- Comentarios del código.
- Commits de Git.
- README.
- Documentación de la API.

Mi recomendación es que trabajemos con nombres en inglés desde el primer archivo para evitar traducciones posteriores.

### 9.2 Clean Code

Debemos cumplir estos criterios\:

- Separar responsabilidades.
- Mantener la lógica de negocio fuera de los controladores.
- Utilizar variables de entorno para información sensible.
- No colocar API keys ni cadenas de conexión directamente en el código.

Por ejemplo, la conexión a MySQL debe configurarse mediante variables de entorno.

### 9.3 Control de versiones

Se exige\:

- GitHub o GitLab.
- Repositorio público.
- Historial de commits claro.
- Commits progresivos que reflejen el desarrollo.

No debemos subir todo al repositorio en un solo commit al terminar.

### 9.4 Manejo de errores

El backend debe responder de manera controlada cuando recibe información incorrecta.

Por ejemplo\:

Si el usuario intenta registrar una visita sin nombre, el backend debe devolver una respuesta de validación, no un error HTTP 500 genérico.

---

## 10\. Sustentación ante el comité

Esta parte no debemos subestimarla.

El documento indica que la sustentación será parcial o totalmente en inglés.

No se espera que leas el código línea por línea. Se espera que puedas explicar y defender tus decisiones técnicas.

Debes prepararte para explicar cinco aspectos\:

1. **Arquitectura\:** cómo se comunican frontend, backend y base de datos.
2. **Diagrama de secuencia\:** cómo funciona el registro y la consulta.
3. **Código fuente\:** cómo implementaste cada componente.
4. **Buenas prácticas\:** qué decisiones aplicaste y por qué.
5. **Stack tecnológico\:** por qué elegiste esas tecnologías y cuál fue el reto técnico más difícil.

Esto significa que no basta con que yo te entregue código funcional. Debes comprender qué hace cada archivo y cómo se conecta con el resto.

---

## 11\. Aspectos que el documento NO especifica

Hay algunas cosas que no debemos confundir con requisitos obligatorios.

| Aspecto | ¿Está especificado? |
|--------|--------|
| Inicio de sesión | No |
| Sistema de usuarios y roles | No |
| Autenticación JWT | No |
| Diseño responsive | No |
| Paginación | No |
| Filtros avanzados | No |
| Editar y eliminar | Solo como bonus |
| Buscador | Solo como bonus |
| Pruebas automatizadas | No |
| Número máximo de registros | No |
| Formato específico de documento | No |
| Framework CSS | No |
| Idioma de la interfaz | No |

Esto nos permite evitar complejidad innecesaria.

Por ejemplo, no necesitamos implementar autenticación JWT, permisos, múltiples roles ni una arquitectura de microservicios para resolver este reto.

La prioridad es construir una aplicación pequeña, funcional, correctamente estructurada y fácil de defender.

---

# 12\. Plan de desarrollo que seguiremos

Propongo dividir el trabajo en fases para no avanzar desordenadamente.

## Roadmap del proyecto

1. **Fase 1 - Análisis y diseño**
   
   - Confirmar stack.
   - Definir arquitectura.
   - Diseñar modelo de datos.
   - Elaborar diagrama de secuencia.
   - Preparar mockup.
     
     (Primera prioridad)
2. **Fase 2 - Configuración**
   
   - Crear repositorio.
   - Configurar React.
   - Configurar FastAPI.
   - Configurar MySQL.
   - Preparar variables de entorno.
3. **Fase 3 - Base de datos y backend**
   
   - Crear tabla.
   - Implementar stored procedures.
   - Configurar conexión.
   - Crear POST y GET.
   - Implementar validaciones y manejo de errores.
4. **Fase 4 - Frontend**
   
   - Construir formulario.
   - Construir tabla.
   - Conectar API.
   - Mostrar resultados.
   - Manejar errores y estados de carga.
5. **Fase 5 - Integración y pruebas**
   
   - Registrar visitas.
   - Consultar registros.
   - Comprobar persistencia.
   - Probar entradas inválidas.
   - Verificar funcionamiento completo.
6. **Fase 6 - Despliegue**
   
   - Desplegar frontend.
   - Desplegar backend.
   - Configurar base de datos.
   - Configurar variables de entorno.
   - Comprobar URL pública.
7. **Fase 7 - Entrega**
   
   - README.md.
   - PROMPTS.md.
   - Diagramas.
   - Mockup.
   - Revisión del repositorio.
   - Preparación de sustentación.
8. **Fase 8 - Bonus (si hay tiempo)**
   
   - PUT.
   - DELETE.
   - Buscador.

## 13\. Mi evaluación del reto

Considero que es un proyecto de complejidad baja a intermedia desde el punto de vista técnico, pero tiene varias exigencias que pueden generar problemas si no se planifican correctamente.

Los tres puntos que requieren mayor atención son\:

1. **Stored Procedures\:** debemos asegurarnos de que el backend realmente los ejecute y no simplemente tenga los archivos SQL guardados.
2. **Despliegue\:** tenemos que conseguir que frontend, backend y MySQL funcionen correctamente en entornos públicos.
3. **Sustentación\:** debes poder explicar el funcionamiento de toda la aplicación, posiblemente en inglés.

La dificultad no está tanto en construir el CRUD básico, sino en cumplir todos los requisitos de manera demostrable.

---

# 14\. Antes de comenzar: decisiones técnicas

Mi propuesta inicial es\:

## Stack propuesto

[![File:React-icon.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/GAruqNlRgX0K-6SLOSgLIXhPRmx9hipuX-kgsl4quf_xww3OSQXjUqNhG0h0MVMA-bQzDdv8YnLH__ZCCLFU_fYB_UI9KCSOodOaZCGLrXCIQiQ3sYLI8Os2IE6KybxkLOhxg1hqy5LOGO1uuYTI4LLDjkDvplNnxptFa62G3OW340PUIZZTjzF7rZb2wjOR?purpose=fullsize)](https://commons.wikimedia.org/wiki/File%3AReact-icon.svg)

**React**

Frontend

---

[![Kanbel Technologies](https://images.openai.com/static-rsc-4/-JnY6QT744K1FlIWTPkdFtpkkPvm9T62yKnGHtNGWIxvJiWyWhk7N6_Edmmf2KCO1qRnBkwy40ZbLUeIqFZ64sZ4sl8NfGtU86g19wLE7ES1E0AoAur7eKUGHRx3kvr0nUcmKtTRGA6hGauPUSKs3UIZoJ587OUSdsEHn-sUGgKEprTiXgLbZsoALJSxsAPI?purpose=fullsize)](https://www.kanbeltech.com/)

**Python + FastAPI**

Backend REST

---

[![Kanbel Technologies](https://images.openai.com/static-rsc-4/pizB7F_hFAp5aACz4wU7YNG9uzx0G12z_DWqkp6blBAL1oN6zdhDJmtquYPERDuTaWtPBMECoZWOl25NDu49mFIz9L2R8VgeRlFRSY4wk8JOX4VbrXftTGUIaq0l-JDqZPsy9c2tWbOn3f-Q9YoNpvMbRlsFu5j4HZHwQuLB7Bty1t7SMPhjYaahl6CBHA6i?purpose=fullsize)](https://www.kanbeltech.com/)

**MySQL**

Base de datos y SP

---

[![GitHub - railwayapp/awesome-railway: A curated list of awesome things related to Railway](https://images.openai.com/static-rsc-4/cMY85mPOGOBDUOdv96KqoM89NZJD2_2bP1FT_nR2G5yKYGMxFrtK-AbUDVxdQrp6HZYHdgSXwYOkRMJTSCeG13FnTuKUkqcVEIdq_TI99VRrf3deS65ueO6OnDKtg7Th-0IpoxdLXlF5QmwovH9te2-i5fSei4tnkf6VY7_QZXb_SNf4wEePPTvVhtsyVATD?purpose=fullsize)](https://github.com/railwayapp/awesome-railway)

**Railway**

Despliegue

FastAPI tiene la ventaja de que ya has trabajado con él en el backend del hackathon BBVA, aunque aquí utilizaremos MySQL en lugar de PostgreSQL.

Quiero que confirmemos el stack antes de crear archivos o escribir código.

**Configuración inicial del proyecto**

Frontend

React

Angular

---

Backend

Python + FastAPI

\.NET + ASP.NET Core

---

Base de datos

MySQL

SQL Server

---

Despliegue

Railway

AWS

Azure

[Confirmar stack y comenzar Fase 1]

**Mi criterio\:** primero completamos el diseño y verificamos que cumple con el documento. Después empezamos a programar. No avanzaremos a la siguiente fase hasta que la anterior esté terminada y comprobada.

## Prompt:
29/12/2026, 12:56:30 p. m.

Confirmemos este stack para el proyecto Fractal DTP-L0-2026: Frontend: React. Backend: Python + FastAPI. Base de datos: MySQL. Despliegue: Railway. Comencemos la Fase 1, sin saltarnos pasos.

## Response:
29/12/2026, 12:56:38 p. m. · gpt-6-mini

> **Iniciando fase uno**
>
> Estoy definiendo alcance, arquitectura y datos antes de construir. Propongo confirmar primero el flujo de ingreso y salida, los motivos permitidos, los roles, y la regla de alerta para evitar ambigüedades posteriores.
>
> **Inició la fase uno**
>
> 
>
> ****
>
> 
>
> Procesó durante 18s

# FASE 1 — Análisis y diseño

(Stack confirmado) (Fase 1 en curso)

Queda establecido el siguiente stack para el proyecto Fractal DTP-L0-2026\:

| Componente | Tecnología |
|--------|--------|
| Frontend | React |
| Backend | Python + FastAPI |
| Base de datos | MySQL |
| Despliegue | Railway |
| Control de versiones | Git + GitHub |

**Regla de trabajo\:** no comenzaremos a programar todavía. Primero definiremos el funcionamiento, la arquitectura, los datos y los diagramas. Cuando terminemos esta fase, tendremos una especificación técnica que servirá como guía para todo el desarrollo.

## Paso 1.1 — Definición funcional del sistema

Primero vamos a establecer exactamente qué hará nuestra aplicación.

### Nombre del proyecto

**Visitor Registration System**

Nombre interno sugerido para el repositorio\:

`fractal-visitor-registration`

### Objetivo

Desarrollar una aplicación web que permita registrar las visitas de clientes en una sucursal y consultar los registros realizados durante el día.

### Actores del sistema

Por el alcance del documento, identificamos un único actor\:

\- **Operator\:** persona encargada de registrar y consultar las visitas.

No implementaremos autenticación ni administración de usuarios porque no son requisitos del reto.

### Funcionalidades principales

**1\. Registrar una visita**

El operador podrá ingresar\:

- Nombre completo.
- Número de documento.
- Motivo de la visita.

El sistema registrará automáticamente la fecha y hora.

---

**2\. Consultar visitas**

El operador podrá visualizar una tabla con las visitas registradas durante el día.

La tabla mostrará\:

- Nombre.
- Documento.
- Motivo.
- Hora de registro.
  
  ---
  
  **3\. Validar información**
  
  El sistema no permitirá guardar registros con campos obligatorios vacíos.

La validación se realizará tanto en frontend como en backend.

### Reglas de negocio propuestas

Estas reglas complementan los requisitos del documento. Las identificaremos como decisiones de diseño, no como condiciones textuales impuestas por Fractal.

| Código | Regla |
|--------|--------|
| BR-01 | Todos los campos del formulario son obligatorios. |
| BR-02 | El sistema asigna automáticamente la fecha y hora. |
| BR-03 | El operador no introduce manualmente la hora. |
| BR-04 | Los registros se almacenan en MySQL. |
| BR-05 | La tabla muestra las visitas del día actual. |
| BR-06 | Los registros se ordenan del más reciente al más antiguo. |
| BR-07 | No se aceptan valores compuestos únicamente por espacios. |

**Una precisión\:** el documento no establece que el número de documento deba tener ocho dígitos. Por eso no vamos a imponer esa restricción sin necesidad.

## Decisión pendiente del Paso 1.1

En el prototipo original, el campo **Motivo de la visita** parece ser una lista desplegable. Algunos ejemplos que aparecen son\:

- Apertura de cuenta.
- Reclamo.
- Asesoría.
- Consulta.

Tenemos dos alternativas\:

**A. Lista desplegable\:** el operador selecciona uno de los motivos disponibles. Evita diferencias en la escritura y facilita la organización de los datos.

**B. Texto libre\:** el operador escribe cualquier motivo. Ofrece mayor flexibilidad.

**Mi recomendación es A**, porque se ajusta mejor al prototipo de Fractal y permite mantener registros consistentes.

¿Qué opción utilizaremos? No avanzaré al siguiente paso hasta cerrar esta decisión.

## Prompt:
29/12/2026, 12:59:18 p. m.

Opción A

## Response:
29/12/2026, 12:59:23 p. m. · gpt-6-mini

Perfecto. Utilizaremos la **opción A: lista desplegable**\.

## Paso 1.1 — Definición funcional

(Completado)

### Motivos de visita

Tomaremos como opciones iniciales los cuatro motivos que aparecen en el prototipo de Fractal\:

**Motivo de la visita**

- Apertura de cuenta
- Reclamo
- Asesoría
- Consulta
Selección actual no disponible.

Vista ilustrativa del campo que implementaremos.

Estos valores se almacenarán en la base de datos como texto.

### Reglas actualizadas

- BR-01: todos los campos son obligatorios.
- BR-02: fecha y hora automáticas.
- BR-03: el operador no introduce manualmente la hora.
- BR-04: almacenamiento en MySQL.
- BR-05: mostrar visitas del día actual.
- BR-06: ordenar de más reciente a más antiguo.
- BR-07: rechazar campos vacíos o con espacios.
- BR-08: el motivo debe seleccionarse de las opciones disponibles.

---

## Paso 1.2 — Definición del alcance

Antes de diseñar la arquitectura, dejaremos delimitado qué incluye nuestra primera versión.

| Funcionalidad | Primera versión |
|--------|--------|
| Registrar visitas | (Incluido) |
| Listar visitas del día | (Incluido) |
| Validar campos | (Incluido) |
| Seleccionar motivo | (Incluido) |
| Editar visitas | (Bonus) |
| Eliminar visitas | (Bonus) |
| Buscar visitas | (Bonus) |
| Inicio de sesión | (Fuera de alcance) |
| Gestión de usuarios | (Fuera de alcance) |

### Criterios de funcionamiento

1. Al ingresar, el operador verá el formulario y la tabla de visitas del día.
2. Al registrar una visita correctamente, aparecerá en la tabla sin necesidad de recargar manualmente la página.
3. Si ocurre un error, se mostrará un mensaje comprensible.
4. Al volver a abrir la aplicación, los registros seguirán disponibles porque estarán almacenados en MySQL.
5. La consulta del día se determinará utilizando la fecha de registro y la zona horaria de Perú.

Paso 1.2 completado — Alcance funcional definido.

**Siguiente\:** Paso 1.3 — Diseño de arquitectura técnica. Aquí definiremos cómo se conectarán React, FastAPI, MySQL y los procedimientos almacenados, incluyendo las responsabilidades de cada componente.

No comenzaremos a programar hasta cerrar toda la Fase 1.

## Prompt:
29/12/2026, 1:00:12 p. m.

Continuemos

## Response:
29/12/2026, 1:00:17 p. m. · gpt-6-mini

# FASE 1 - Análisis y diseño

## Paso 1.3 - Diseño de arquitectura técnica

(En desarrollo) (Arquitectura)

En este paso definiremos cómo se comunicarán los componentes de nuestra aplicación y qué responsabilidad tendrá cada uno.

La idea es evitar que React acceda directamente a MySQL o que FastAPI concentre toda la lógica en un solo archivo.

## 1\. Arquitectura general

Nuestra aplicación tendrá tres capas principales\:

[![File:React-icon.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/GAruqNlRgX0K-6SLOSgLIXhPRmx9hipuX-kgsl4quf_xww3OSQXjUqNhG0h0MVMA-bQzDdv8YnLH__ZCCLFU_fYB_UI9KCSOodOaZCGLrXCIQiQ3sYLI8Os2IE6KybxkLOhxg1hqy5LOGO1uuYTI4LLDjkDvplNnxptFa62G3OW340PUIZZTjzF7rZb2wjOR?purpose=fullsize)](https://commons.wikimedia.org/wiki/File%3AReact-icon.svg)

**1\. Presentación - React**

Interfaz gráfica con la que interactúa el operador.

(Frontend)

HTTP / JSON

---

[![Kanbel Technologies](https://images.openai.com/static-rsc-4/-JnY6QT744K1FlIWTPkdFtpkkPvm9T62yKnGHtNGWIxvJiWyWhk7N6_Edmmf2KCO1qRnBkwy40ZbLUeIqFZ64sZ4sl8NfGtU86g19wLE7ES1E0AoAur7eKUGHRx3kvr0nUcmKtTRGA6hGauPUSKs3UIZoJ587OUSdsEHn-sUGgKEprTiXgLbZsoALJSxsAPI?purpose=fullsize)](https://www.kanbeltech.com/)

**2\. Aplicación - FastAPI**

Recibe solicitudes, valida información y ejecuta la lógica de negocio.

(Backend)

Conexión SQL / Stored Procedures

---

[![Kanbel Technologies](https://images.openai.com/static-rsc-4/pizB7F_hFAp5aACz4wU7YNG9uzx0G12z_DWqkp6blBAL1oN6zdhDJmtquYPERDuTaWtPBMECoZWOl25NDu49mFIz9L2R8VgeRlFRSY4wk8JOX4VbrXftTGUIaq0l-JDqZPsy9c2tWbOn3f-Q9YoNpvMbRlsFu5j4HZHwQuLB7Bty1t7SMPhjYaahl6CBHA6i?purpose=fullsize)](https://www.kanbeltech.com/)

**3\. Persistencia - MySQL**

Almacena las visitas y ejecuta procedimientos almacenados.

(Base de datos)

### ¿Cómo funciona esta arquitectura?

Imaginemos que el operador registra a un cliente llamado Carlos Ruiz.

1. React recopila el nombre, documento y motivo.
2. React envía una solicitud HTTP POST a FastAPI.
3. FastAPI recibe los datos y comprueba que sean válidos.
4. El servicio de visitas procesa la operación.
5. El repositorio ejecuta el procedimiento almacenado en MySQL.
6. MySQL inserta el registro.
7. FastAPI devuelve una respuesta.
8. React actualiza la tabla.

La consulta de visitas sigue un proceso parecido, pero utilizando GET.

## 2\. Responsabilidades de cada componente

Esta separación es importante porque Fractal evalúa las buenas prácticas y la arquitectura (R0.10).

| Componente | Responsabilidad |
|--------|--------|
| React | Interfaz y experiencia de usuario |
| API Routes | Recibir solicitudes HTTP |
| Schemas | Validar y estructurar los datos |
| Services | Gestionar la lógica de negocio |
| Repositories | Acceder a la base de datos |
| Stored Procedures | Ejecutar operaciones SQL |
| MySQL | Almacenar y consultar registros |

### Ejemplo práctico

Supongamos que enviamos\:

```json
{
  "full_name": "Carlos Ruiz",
  "document_number": "44120398",
  "visit_reason": "Reclamo"
}
```

FastAPI recibirá este objeto, comprobará su validez y solicitará al repositorio que ejecute\:

```sql
CALL sp_create_visit(
    'Carlos Ruiz',
    '44120398',
    'Reclamo'
);
```

El procedimiento almacenado será responsable de insertar el registro en MySQL.

**Importante\:** la consulta SQL anterior es ilustrativa. Todavía no hemos implementado el procedimiento.

---

## 3\. Diseño de la API REST

Definiremos los endpoints que utilizará React.

(POST) **/api/visits**

Registrar una nueva visita.

Request: nombre, documento y motivo.

Response: confirmación del registro creado.

---

(GET) **/api/visits**

Consultar las visitas del día actual.

Response: lista de visitas con su fecha y hora.

### Respuestas HTTP previstas

| Código | Significado | Situación |
|--------|--------|--------|
| 200 | OK | Consulta exitosa |
| 201 | Created | Visita registrada |
| 400 | Bad Request | Información inválida |
| 422 | Unprocessable Entity | Error de validación del esquema |
| 500 | Internal Server Error | Error interno inesperado |

No debemos devolver un 500 para errores normales de validación.

También estableceremos un formato uniforme de respuestas JSON para facilitar la comunicación entre React y FastAPI.

---

## 4\. Arquitectura de despliegue

El documento recomienda Railway. Nuestra arquitectura de producción será\:

## Infraestructura propuesta

**Usuario / Operador**

Navegador web

**Railway**

**Frontend**

React

**Backend**

FastAPI

**MySQL**

Base de datos persistente

Cada componente tendrá su configuración de despliegue.

Consideraciones\:

- React tendrá una URL pública.
- FastAPI tendrá una URL pública para la API.
- MySQL estará accesible desde el backend mediante su conexión privada o configuración de red correspondiente.
- Las credenciales se almacenarán como variables de entorno.
- La base de datos debe tener almacenamiento persistente.

No asumiremos que el despliegue está resuelto hasta comprobar las opciones disponibles y sus condiciones en Railway.

## 5\. Decisiones técnicas adicionales

Dejaremos registradas las siguientes decisiones\:

| Decisión | Propuesta |
|--------|--------|
| Comunicación | HTTP mediante JSON |
| Arquitectura backend | Capas |
| Validación | Frontend y backend |
| Acceso a datos | Repository Pattern |
| Consultas SQL | Stored Procedures |
| Configuración sensible | Variables de entorno |
| Zona horaria | America/Lima |
| Identificador | ID autoincremental |
| Orden de registros | Más reciente primero |

Una consideración importante: utilizaremos fechas almacenadas de forma consistente y convertiremos su presentación a la zona horaria de Perú. Así evitaremos errores al consultar las visitas del día.

---

## 6\. Diagrama de arquitectura

Este será nuestro primer diagrama técnico formal\:

```mermaid

flowchart TD
    U["Operator"] --> F["React Frontend"]
    F -->|"HTTP / JSON"| A["FastAPI REST API"]

    subgraph Backend["Backend Architecture"]
        A --> R["Routes"]
        R --> S["Services"]
        S --> P["Repositories"]
    end

    P -->|"CALL Stored Procedures"| SP["MySQL Stored Procedures"]
    SP --> DB[("MySQL Database")]
```

Este diagrama representa la estructura general. Más adelante elaboraremos el diagrama de secuencia específico para registrar y listar visitas, que es otro entregable obligatorio.

---

## 7\. Criterios de aceptación de este paso

Antes de avanzar, verificaremos que tengamos definidas estas decisiones\:

- [x] Arquitectura de tres capas.
- [x] Responsabilidades de cada componente.
- [x] Comunicación HTTP/JSON.
- [x] Endpoints POST y GET.
- [x] Uso obligatorio de procedimientos almacenados.
- [x] Separación entre servicios y repositorios.
- [x] Arquitectura de despliegue en Railway.
- [x] Gestión de variables de entorno.
- [x] Consideración de zona horaria.

(Paso 1.3 completado - Diseño de arquitectura)

---

## Siguiente: Paso 1.4 - Diagrama de secuencia

Ahora construiremos dos flujos\:

1. **Registrar visita\:** desde que el operador presiona Guardar hasta que MySQL confirma la inserción.
2. **Listar visitas\:** desde que React solicita los registros hasta que muestra los resultados.

Este entregable vale 8 puntos en la evaluación de Fractal (R0.6).

Antes de continuar, necesito que confirmes una decisión de arquitectura: ¿aprobamos esta estructura con Routes → Services → Repositories → Stored Procedures?

Mi recomendación es mantenerla. Es suficientemente organizada para demostrar buenas prácticas sin introducir complejidad innecesaria.

## Prompt:
29/12/2026, 1:02:50 p. m.

Estructura aprobada

## Response:
29/12/2026, 1:02:53 p. m. · gpt-6-mini

# FASE 1 - Análisis y diseño

## Paso 1.4 - Diagramas de secuencia

(Estructura aprobada) (Paso 1.4 en curso)

Ahora vamos a documentar cómo se ejecutan las dos operaciones principales de nuestro sistema.

Este entregable es obligatorio según el documento de Fractal y representa **8 puntos (R0.6)**\.

Prepararemos dos diagramas independientes para que podamos explicar cada proceso durante la sustentación.

## 1\. Diagrama de secuencia: registrar visita

**Objetivo\:** representar todo el proceso desde que el operador presiona el botón de guardar hasta que el registro queda almacenado en MySQL.

```mermaid

sequenceDiagram
    actor Operator
    participant React as React Frontend
    participant API as FastAPI Routes
    participant Service as Visit Service
    participant Repo as Visit Repository
    participant SP as MySQL Stored Procedure
    participant DB as MySQL Database

    Operator->>React: Complete form and click Save
    React->>React: Validate required fields

    alt Invalid frontend data
        React-->>Operator: Display validation errors
    else Valid frontend data
        React->>API: POST /api/visits
        API->>API: Validate request schema
        API->>Service: create_visit(data)
        Service->>Repo: create_visit(data)
        Repo->>SP: CALL sp_create_visit(...)
        SP->>DB: INSERT visit record
        DB-->>SP: Insert result
        SP-->>Repo: Created visit ID
        Repo-->>Service: Creation result
        Service-->>API: Created visit
        API-->>React: HTTP 201 Created
        React->>API: GET /api/visits
        API->>Service: get_today_visits()
        Service->>Repo: get_today_visits()
        Repo->>SP: CALL sp_get_visits()
        SP->>DB: SELECT today's visits
        DB-->>SP: Visit records
        SP-->>Repo: Visit records
        Repo-->>Service: Visit list
        Service-->>API: Visit list
        API-->>React: HTTP 200 OK
        React-->>Operator: Display updated table
    end
```

### Explicación del proceso

| N.º | Responsable | Acción |
|--------|--------|--------|
| 1 | Operator | Completa el formulario. |
| 2 | React | Valida los campos. |
| 3 | React | Envía POST a FastAPI. |
| 4 | FastAPI | Valida los datos recibidos. |
| 5 | Service | Gestiona la operación. |
| 6 | Repository | Solicita la ejecución del SP. |
| 7 | MySQL | Inserta el registro. |
| 8 | FastAPI | Devuelve HTTP 201. |
| 9 | React | Solicita nuevamente las visitas. |
| 10 | React | Actualiza la tabla. |

**Decisión técnica\:** después de guardar correctamente, React realizará una nueva consulta GET para actualizar la tabla. Así nos aseguramos de mostrar los datos recuperados de la base de datos y no solamente los datos que estaban en el formulario.

## 2\. Diagrama de secuencia: listar visitas

**Objetivo\:** representar cómo se recuperan los registros correspondientes al día actual.

```mermaid

sequenceDiagram
    actor Operator
    participant React as React Frontend
    participant API as FastAPI Routes
    participant Service as Visit Service
    participant Repo as Visit Repository
    participant SP as MySQL Stored Procedure
    participant DB as MySQL Database

    Operator->>React: Open application
    React->>API: GET /api/visits
    API->>Service: get_today_visits()
    Service->>Repo: get_today_visits()
    Repo->>SP: CALL sp_get_visits()
    SP->>DB: SELECT today's visits
    DB-->>SP: Return visit records
    SP-->>Repo: Return result set
    Repo-->>Service: Return visits
    Service-->>API: Return visits
    API-->>React: HTTP 200 OK + JSON

    alt Records found
        React-->>Operator: Display visits table
    else No records found
        React-->>Operator: Display empty state
    end
```

### Explicación del proceso

| N.º | Responsable | Acción |
|--------|--------|--------|
| 1 | Operator | Abre la aplicación. |
| 2 | React | Solicita las visitas. |
| 3 | FastAPI | Recibe GET. |
| 4 | Service | Gestiona la consulta. |
| 5 | Repository | Ejecuta el procedimiento almacenado. |
| 6 | MySQL | Recupera las visitas del día. |
| 7 | FastAPI | Devuelve HTTP 200 y JSON. |
| 8 | React | Muestra los resultados. |

Si no existen registros, mostraremos un mensaje como «No visits registered today».

---

## 3\. Manejo de errores

También debemos contemplar qué ocurre cuando algo falla.

| Situación | Respuesta esperada |
|--------|--------|
| Nombre vacío | Error de validación |
| Documento vacío | Error de validación |
| Motivo no seleccionado | Error de validación |
| Motivo no permitido | HTTP 422 o 400 |
| Error de conexión MySQL | Error controlado del servidor |
| Error al ejecutar SP | Error controlado del servidor |
| Consulta sin resultados | HTTP 200 con lista vacía |

No todos los errores deben mostrarse de la misma manera. El usuario debe recibir mensajes comprensibles y los detalles técnicos deben quedar registrados en los logs del backend.

## 4\. Resultado del paso

**Documentación de secuencia** (Preparada)

Diagrama de registro de visitas.

Diagrama de consulta de visitas.

Responsabilidades identificadas.

Manejo de errores definido.

---

**Entregable\:** `docs/sequence-diagram.md`

Los diagramas están preparados como diseño; todavía deberán verificarse contra la implementación real.

---

# Paso 1.5 - Diseño del modelo de datos

Ahora vamos a definir la estructura de MySQL.

Este paso representa otros **6 puntos (R0.7)**\.

Nuestra aplicación tendrá una única tabla principal: `visits`\.

## Propuesta inicial

| Campo | Tipo MySQL | Restricción |
|--------|--------|--------|
| id | INT | PK, AUTO\_INCREMENT |
| full\_name | VARCHAR(150) | NOT NULL |
| document\_number | VARCHAR(20) | NOT NULL |
| visit\_reason | VARCHAR(50) | NOT NULL |
| created\_at | DATETIME | NOT NULL |

### Diagrama entidad-relación

```mermaid

erDiagram
    VISITS {
        INT id PK
        VARCHAR full_name
        VARCHAR document_number
        VARCHAR visit_reason
        DATETIME created_at
    }
```

### Decisiones que debemos tomar

Hay tres detalles que quiero cerrar antes de aprobar el modelo\:

1. **Documento\:** propongo VARCHAR(20), porque no sabemos si todos los documentos tendrán ocho dígitos.
2. **Motivo\:** propongo almacenar el texto seleccionado, por ejemplo `Apertura de cuenta`, en lugar de un identificador numérico.
3. **Fecha y hora\:** propongo `DATETIME` con generación automática en la base de datos, configurando la zona horaria de Perú.

Mi recomendación es mantener estas tres decisiones.

**¿Aprobamos este modelo de datos para continuar con el diseño del mockup?**

## Prompt:
29/12/2026, 1:09:28 p. m.

Me parece bien la propuesta, ya que la cantidad de dígitos del documento puede variar, ya sea por distintos países, acepto la propuesta de almacenar los textos, y la fecha y hora están bien, continuemos

## Response:
29/12/2026, 1:09:54 p. m. · gpt-6-mini

# FASE 1 — Análisis y diseño

(Modelo de datos aprobado) (Paso 1.6)

Quedan aprobadas las tres decisiones\:

- `document_number`\: `VARCHAR(20)`, para admitir documentos de diferentes países y longitudes.
- `visit_reason`\: almacenará directamente el texto seleccionado.
- `created_at`\: `DATETIME`, generado automáticamente por MySQL.

Esto evita imponer restricciones innecesarias a los visitantes y mantiene sencillo el modelo.

## Paso 1.5 — Modelo de datos definitivo

**Tabla `visits`** (Aprobada)

| Campo | Tipo | Configuración |
|--------|--------|--------|
| id | INT | PRIMARY KEY, AUTO\_INCREMENT |
| full\_name | VARCHAR(150) | NOT NULL |
| document\_number | VARCHAR(20) | NOT NULL |
| visit\_reason | VARCHAR(50) | NOT NULL |
| created\_at | DATETIME | NOT NULL, DEFAULT CURRENT\_TIMESTAMP |

Una tabla, sin relaciones adicionales.

Una precisión técnica: MySQL almacenará la fecha y hora según la configuración de zona horaria del servidor. Configuraremos y verificaremos `America/Lima` para evitar discrepancias.

Este modelo será nuestra referencia para implementar los procedimientos almacenados y los esquemas de FastAPI.

---

## Paso 1.6 — Diseño del prototipo de interfaz (Mockup)

Este será el diseño visual de nuestra aplicación. El documento de Fractal permite proponer mejoras respecto al prototipo original, así que mantendremos su estructura principal, pero organizaremos mejor los elementos.

### 1\. Identidad de la aplicación

**Nombre\:** Visitor Registration System

**Objetivo de la interfaz\:** permitir que el operador registre visitantes y consulte rápidamente las visitas del día.

Propuesta visual\:

- Diseño limpio y profesional.
- Fondo gris muy claro.
- Paneles blancos.
- Azul como color principal.
- Formularios sencillos.
- Tabla con buena legibilidad.
- Diseño adaptable a escritorio y dispositivos móviles.

### 2\. Distribución de la pantalla

**Visitor Registration**

Branch management system

(Online)

# Visitor Management

Register and manage today's visitors.

**New Visit**

Full Name \*

Enter visitor's full name

Document Number \*

Enter document number

Visit Reason \*

Select a reason

**Register Visit**

**Today's Visits** (2 visits)

Search visitor...

**VISITOR RECORDS**

Illustrative records — not real visitor data.

### 3\. Componentes de la interfaz

| Componente | Función |
|--------|--------|
| Header | Identidad del sistema |
| New Visit | Formulario de registro |
| Full Name | Campo de nombre |
| Document Number | Campo de documento |
| Visit Reason | Lista desplegable |
| Register Visit | Botón de registro |
| Today's Visits | Tabla de visitas |
| Search | Buscador adicional (bonus) |

**Una decisión de diseño\:** el buscador aparece en el mockup como una mejora opcional. No lo implementaremos antes de completar los requerimientos obligatorios.

### 4\. Comportamientos de la interfaz

También debemos definir qué verá el usuario en diferentes situaciones\:

- Formulario vacío: campos preparados para ingresar información.
- Registro exitoso: mensaje de confirmación y tabla actualizada.
- Campos incompletos: mensajes indicando qué falta.
- Error del servidor: mensaje informando que no se pudo guardar.
- Sin visitas: mensaje indicando que todavía no existen registros para el día.
- Cargando información: indicador visual mientras se consulta la API.

---

## 5\. Decisiones del mockup

Quedan propuestas estas características\:

- [x] Encabezado con identidad del sistema.
- [x] Formulario de tres campos.
- [x] Motivos mediante lista desplegable.
- [x] Botón para registrar visitas.
- [x] Tabla de visitas del día.
- [x] Indicadores de carga y errores.
- [x] Diseño adaptable.
- [x] Buscador reservado para el bonus.

**Entregable previsto\:** `docs/mockup.md` y posteriormente las pantallas implementadas en React.

---

## Estado general de la Fase 1

## Control de avance

### Necesito tu aprobación del mockup

¿Aprobamos esta distribución visual para utilizarla como referencia durante el desarrollo de React?

Sí, aprobamos el diseño.

Quiero realizar algunos cambios.

[Confirmar]

Una vez aprobado, haremos la revisión final de los entregables y cerraremos la Fase 1 antes de comenzar a programar.

## Prompt:
29/12/2026, 1:11:06 p. m.

Apruebo el mockup del Visitor Registration System. Continuemos con el paso 1.7.

## Response:
29/12/2026, 1:11:13 p. m. · gpt-6-mini

# Paso 1.7 — Revisión y cierre del diseño

(Mockup aprobado) (Diseño consolidado)

Con tu aprobación, queda definido el diseño base del **Visitor Registration System**\. Antes de pasar al desarrollo, consolidamos todas las decisiones para evitar cambios de arquitectura durante la implementación.

## 1\. Resumen de decisiones aprobadas

| Elemento | Decisión |
|--------|--------|
| Nombre | Visitor Registration System |
| Frontend | React |
| Backend | Python + FastAPI |
| Base de datos | MySQL |
| Despliegue | Railway |
| Actor | Operator |
| Zona horaria | America/Lima |
| Interfaz | Mockup aprobado |
| Idioma del código | Inglés |

## 2\. Funcionalidades del sistema

**Incluidas en la primera versión\:**

- Registrar una visita.
- Validar los campos obligatorios.
- Seleccionar el motivo desde una lista desplegable.
- Generar automáticamente la fecha y hora.
- Consultar las visitas del día.
- Mostrar primero las visitas más recientes.

**Funcionalidades bonus\:**

- Editar visitas.
- Eliminar visitas.
- Buscar visitas.

**Fuera del alcance\:**

- Inicio de sesión.
- Gestión de usuarios.
- Roles y permisos.

## 3\. Arquitectura definitiva

**React — Frontend**

Interfaz y validaciones visuales

**FastAPI — Backend**

Routes → Schemas → Services → Repositories

**MySQL Stored Procedures**

Inserción y consulta de visitas

**MySQL Database**

Tabla visits

## 4\. Modelo de datos definitivo

Tabla: `visits`

| Campo | Tipo | Restricción |
|--------|--------|--------|
| id | INT | Primary Key, Auto Increment |
| full\_name | VARCHAR(150) | NOT NULL |
| document\_number | VARCHAR(20) | NOT NULL |
| visit\_reason | VARCHAR(50) | NOT NULL |
| created\_at | DATETIME | NOT NULL, automático |

## 5\. API definida

| Método | Endpoint | Función |
|--------|--------|--------|
| POST | `/api/visits` | Registrar visita |
| GET | `/api/visits` | Listar visitas del día |

Las operaciones de edición y eliminación quedan reservadas para el bonus.

## 6\. Estado de la Fase 1

1.1

Definición funcional

(Aprobado)

1.2

Definición del alcance

(Aprobado)

1.3

Diseño de arquitectura

(Aprobado)

1.4

Diagramas de secuencia

(Aprobado)

1.5

Modelo de datos

(Aprobado)

1.6

Diseño del mockup

(Aprobado)

1.7

Revisión y cierre del diseño

(Aprobado)

---

**Fase 1 — Diseño**

# 100%

(Paso 1.7 completado)

**La Fase 1 queda cerrada.** Ya tenemos definido qué construiremos, cómo funcionará y qué tecnologías utilizaremos. Todavía no hemos creado archivos ni comenzado la implementación.

El siguiente paso será la **Fase 2 — Preparación del entorno y creación del proyecto**, donde configuraremos las herramientas y construiremos la estructura inicial del repositorio.

Esperaré tu indicación antes de comenzar la Fase 2.

## Prompt:
29/12/2026, 1:12:49 p. m.

Todo en orden, pasemos a la fase 2

## Response:
29/12/2026, 1:12:55 p. m. · gpt-6-mini

> **Iniciando fase 2**
>
> Estoy comenzando con una verificación del entorno antes de crear archivos o instalar dependencias. En PowerShell, ejecuta:
> 
> ```powershell
> py --version
> python --version
> node --version
> npm --version
> git --version
> mysql --version
> ```
> 
> Luego compárteme exactamente la salida para decidir el siguiente paso.
>
> **Inició la fase 2**
>
> 
>
> ****
>
> 
>
> Procesó durante 5s

# Fase 2 - Preparación del entorno y creación del proyecto

(Fase iniciada)

En esta fase prepararemos el entorno de desarrollo y dejaremos listo el repositorio para comenzar a programar. Todavía no implementaremos funcionalidades: primero comprobaremos que las herramientas estén correctamente instaladas.

## Objetivo de la Fase 2

Al finalizar tendremos\:

1. Herramientas de desarrollo verificadas.
2. Estructura inicial del proyecto.
3. Entorno virtual de Python configurado.
4. Backend FastAPI preparado.
5. Frontend React preparado.
6. Repositorio Git inicializado y conectado a GitHub.

## Paso 2.1 - Verificar las herramientas instaladas

Trabajaremos desde **Windows y Visual Studio Code**, utilizando PowerShell como terminal.

Abre PowerShell (puede ser desde VS Code) y ejecuta estos comandos, uno por uno\:

**1\. Python**

```powershell
py --version
```

**2\. Node.js**

```powershell
node --version
```

**3\. NPM**

```powershell
npm --version
```

**4\. Git**

```powershell
git --version
```

**5\. MySQL**

```powershell
mysql --version
```

Si algún comando devuelve un error indicando que no se reconoce, significa que la herramienta no está instalada o no está agregada al PATH. No instales nada todavía.

## Qué necesitamos verificar

| Herramienta | Uso |
|--------|--------|
| Python 3.12 o superior | Backend con FastAPI |
| Node.js LTS | Ejecutar React |
| NPM | Gestionar dependencias |
| Git | Control de versiones |
| MySQL | Base de datos |

MySQL Workbench es opcional; puede facilitarnos la administración visual de la base de datos.

---

**Tu primera tarea\:** ejecuta los cinco comandos y compárteme los resultados, ya sea copiando el texto o enviando una captura.

No avanzaremos al paso 2.2 hasta comprobar que el entorno está listo.

## Prompt:
29/12/2026, 1:14:34 p. m.

mysql no esta en el path, pero lo tengo instalado con el workbench

## Response:
29/12/2026, 1:14:36 p. m. · gpt-6-mini

Perfecto. Entonces **MySQL está instalado**, pero probablemente el ejecutable `mysql.exe` no está agregado a la variable de entorno `PATH`\.

No necesitamos reinstalar MySQL ni Workbench.

## Paso 2.1 - Configurar el PATH de MySQL

Primero vamos a localizar el ejecutable.

1. Abre el Explorador de archivos.
2. Dirígete a\:

```text
C:\Program Files\MySQL\
```

3. Busca una carpeta llamada `MySQL Server 8.0`, `MySQL Server 8.4` o similar.
4. Entra en `bin`\.

Deberías encontrar el archivo\:

```text
mysql.exe
```

[![How to Install MySQL and MySQL Workbench on Windows](https://images.openai.com/static-rsc-4/W3iseyclu3Bhk9f1wQnXRyHHjC2af97R3XE9RtIe6y3KRYwm2MaKB1EaroP92rAOm-BEhSyS9S-oGSMUXTvCrmSm6aurk5-FnMuRla0xFQeMEQ_5USRTpWMV7RvcGq_JqLawSsbbBfZXhKp9Wj1OAihCHTBQAaJxbfU1j3WDuFYn8lY4OU7Cjj94SJe_4Zrt?purpose=fullsize)](https://www.freecodecamp.org/news/how-to-install-mysql-workbench-on-windows/)

La ruta podría ser\:

```text
C:\Program Files\MySQL\MySQL Server 8.0\bin
```

**No copies la ruta todavía si no coincide con la tuya.**

Dime si encuentras `mysql.exe` dentro de esa carpeta y, si puedes, compárteme la ruta exacta. Después configuraremos el PATH correctamente y comprobaremos la conexión desde PowerShell.

## Prompt:
29/12/2026, 1:14:50 p. m.

pero es realmente necesario eso o no

## Response:
29/12/2026, 1:14:51 p. m. · gpt-6-mini

No, **no es estrictamente necesario**\.

Puedes desarrollar el proyecto utilizando MySQL Workbench para administrar la base de datos y conectarte desde FastAPI mediante un conector de Python, sin utilizar `mysql` desde la terminal.

La diferencia es\:

| Herramienta | ¿Es necesaria? |
|--------|--------|
| MySQL Server | Sí |
| MySQL Workbench | Opcional, pero útil |
| `mysql.exe` en PATH | No |
| Conector MySQL para Python | Sí, para conectar FastAPI con MySQL |

**Mi recomendación\:** no modifiquemos el PATH por ahora. Evitemos configuraciones innecesarias.

Podemos continuar con el paso 2.1 verificando Python, Node.js, NPM y Git. MySQL lo comprobaremos directamente desde Workbench cuando configuremos la conexión del backend.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)