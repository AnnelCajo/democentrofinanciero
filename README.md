Suite de Gestión de OTs y Centro de Control 

Descripción General
Este proyecto nació como la base del área de software de INRELSA, una empresa del sector metalmecánico que brinda servicios a la minería. El sistema funciona como un mini-ERP orientado a ordenar la trazabilidad operativa y el control financiero en un solo lugar. Permite a gerencia y operaciones revisar en tiempo real el estado de las Órdenes de Trabajo (OTs), comparar la facturación real frente a lo proyectado y detectar órdenes anuladas, todo desde una interfaz web ligera pensada para integrarse con Google Workspace.

Nota de confidencialidad: esta versión pública corre en modo demo con datos ficticios en memoria local. Tanto el código conectado a la base operativa como los registros reales de INRELSA se mantienen en privado.

Problema y Solución
- El Problema: En el sector metalmecánico-minero, muchas empresas siguen llevando sus Órdenes de Trabajo de forma manual o en hojas de cálculo separadas. Esto genera cuellos de botella en taller, poca visibilidad entre el avance real y la facturación, y demasiado tiempo perdido armando reportes para gerencia.
- Nuestra Solución: Construí un portal web dividido en cuatro módulos (registro, actualización de estado, resumen financiero y resumen comercial por cliente). Con esto se evita la doble digitación, se automatiza el cálculo del IGV junto con la exportación a PDF y se logra una interfaz fácil de usar para que el personal de planta la adopte sin frenar la operación diaria.

Arquitectura y Stack Tecnológico
- Frontend: HTML5, CSS3 (diseño responsivo con variables CSS) y JavaScript Vanilla (ES6+), junto con Lucide Icons.
- Backend (archivo de referencia Code.gs): Google Apps Script desplegado como Web App / REST API (doGet y doPost).
- Base de Datos e Infraestructura: Google Sheets en producción, memoria local simulada para la versión demo y GitHub Pages para el despliegue público.
- Librerías y APIs: jsPDF y jsPDF-AutoTable para generar reportes en PDF desde el navegador, Canvas API para el fondo interactivo y lógica de autocompletado cruzado entre RUC y Razón Social.

Características Principales
- Registro y autocompletado de OTs: permite ingresar cotizaciones, RUC, razón social, montos en soles o dólares y estados iniciales, completando automáticamente los datos de clientes ya registrados.
- Actualización de estados en tiempo real: maneja etiquetas combinables (Pendiente, Terminado, Entregado, Facturado, Cobrado y Anulado) para reflejar exactamente en qué etapa se encuentra cada orden.
- Semáforo financiero y proyecciones: calcula de forma automática lo facturado real frente a lo pendiente, el potencial total, la cantidad de OTs activas frente a las anuladas y los montos con IGV (18%).
- Resumen comercial y exportación a PDF: agrupa las ventas por cliente y RUC con filtros por mes, búsqueda rápida y descarga directa de reportes ejecutivos en PDF.

Instalación y Uso Rápido
git clone https://github.com/AnnelCajo/democentrofinanciero.git
cd democentrofinanciero
No requiere instalar dependencias ni compilar. Solo abre el archivo index.html en tu navegador.

Si en algún momento se quiere conectar el backend a una hoja de cálculo propia, basta con subir el archivo Code.gs a Google Apps Script, publicarlo como Web App, cambiar modoDemo a false dentro de index.html y colocar la URL generada en scriptUrl.

Annel Cajo Vargas: Responsable del área de software en INRELSA 
