# 💸 Mi Billetera

Aplicación web progresiva para registrar gastos, ingresos y metas de ahorro de forma simple, visual y privada.

🔗 **Aplicación:** https://youevertnk.github.io/Mi-Billetera/

## 📊 ¿Qué puedes hacer?

- Registrar gastos manualmente.
- Usar atajos: taxi, cine, restaurante, supermercado, micro y más.
- Subir una foto de una boleta.
- Detectar automáticamente el monto total con OCR.
- Registrar ingresos y dinero extra.
- Consultar gastos diarios, mensuales y anuales.
- Crear una meta de ahorro.
- Eliminar movimientos.
- Usar la aplicación sin conexión después de instalarla.

## 🧭 Cómo funciona

```mermaid
flowchart LR
    A[📱 Abrir Mi Billetera] --> B{Registrar movimiento}
    B --> C[✍️ Manual]
    B --> D[📷 Foto de boleta]
    C --> E[💾 Guardado local]
    D --> E
    E --> F[📊 Reportes]
    E --> G[💰 Saldo disponible]
    E --> H[🎯 Meta de ahorro]
    📈 Módulos principales
Módulo	Función
🏠 Inicio	Consulta rápida del saldo
➕ Movimiento	Registra gastos e ingresos
📷 Boleta	Analiza una foto localmente
📊 Reportes	Visualiza hábitos de gasto
👤 Perfil	Configura saldo y meta de ahorro


🔐 Privacidad
Los movimientos se guardan localmente en el dispositivo mediante almacenamiento del navegador.

Mi Billetera no crea movimientos ficticios ni envía tus gastos a una base de datos externa.
El código es público, pero los datos personales de cada usuario permanecen en su propio dispositivo.

📲 Instalación en iPhone
1. Abre la aplicación desde Safari.
2. Pulsa Compartir.
3. Selecciona Agregar a pantalla de inicio.
4. Abre Mi Billetera desde el nuevo ícono.
5. Cárgala una vez con internet para activar el modo offline.
🛠️ Tecnologías
- HTML5
- CSS3
- JavaScript
- Progressive Web App
- Service Worker
- IndexedDB
- LocalStorage
- Tesseract.js OCR
- SVG
🧪 Estado del proyecto
✅ Registro manual
✅ Atajos rápidos
✅ Lectura de boletas
✅ Almacenamiento local
✅ Reportes visuales
✅ Meta de ahorro
✅ Diseño responsive
✅ Funcionamiento offline  
📄 Licencia
Proyecto personal de aprendizaje y control financiero.
👨‍💻 Autor:
Desarrollado por Eber Cristobal Mena
