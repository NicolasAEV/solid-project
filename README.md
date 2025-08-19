# 🎯 SOLID Principles API Project

<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
</p>

[articulo medium](https://medium.com/backticks-tildes/the-s-o-l-i-d-principles-in-pictures-b34ce2f1e898)

<p align="center">
  Una API RESTful construida con <strong>NestJS</strong> que demuestra la implementación práctica de los <strong>principios SOLID</strong> en el desarrollo de software moderno.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-v11.0.10-red.svg" alt="NestJS Version" />
  <img src="https://img.shields.io/badge/TypeScript-v5.0-blue.svg" alt="TypeScript Version" />
  <img src="https://img.shields.io/badge/MongoDB-v6.0-green.svg" alt="MongoDB Version" />
  <img src="https://img.shields.io/badge/Status-Production%20Ready-brightgreen.svg" alt="Status" />
</p>

---

## 📖 Descripción del Proyecto

Este proyecto fue creado con el objetivo de **demostrar de manera práctica y profesional cómo implementar los cinco principios SOLID** en una aplicación del mundo real. Cada módulo del sistema representa uno de los principios SOLID, mostrando:

- ✅ **Arquitectura limpia y mantenible**
- ✅ **Código escalable y reutilizable**
- ✅ **Separación clara de responsabilidades**
- ✅ **Patrones de diseño modernos**
- ✅ **Mejores prácticas de desarrollo**

### 🎯 ¿Por qué este proyecto?

En el desarrollo de software empresarial, es crucial entender cómo aplicar principios de diseño sólidos que permitan:
- **Reducir la complejidad** del código
- **Facilitar el mantenimiento** a largo plazo
- **Mejorar la testabilidad** del sistema
- **Permitir extensiones** sin modificar código existente
- **Crear código más legible** y comprensible


---

## 🏗️ Principios SOLID Implementados

### 1. 📋 **Single Responsibility Principle (SRP)**
**Módulo:** `personas/`

> *"Una clase debe tener una única razón para cambiar"*

**Implementación:**
- **PersonasController**: Solo maneja las solicitudes HTTP para entidades de personas
- **PersonasService**: Solo contiene lógica de negocio para operaciones con personas
- **PersonaSchema**: Solo define la estructura de datos para una persona

**¿Por qué?**
- Cada clase tiene una **responsabilidad específica y bien definida**
- Facilita el **mantenimiento y testing**
- Reduce el **acoplamiento** entre componentes

```typescript
// ✅ CORRECTO: Una sola responsabilidad
@Injectable()
export class PersonasService {
  // Solo se encarga de operaciones CRUD de personas
  async create(createPersonaDto: CreatePersonaDto) { ... }
  async findAll() { ... }
}
```

### 2. 🔐 **Open/Closed Principle (OCP)**
**Módulo:** `resportes/`

> *"Las entidades de software deben estar abiertas para extensión, pero cerradas para modificación"*

**Implementación:**
- **ReportGenerator**: Clase base abstracta para generadores
- **VentasReportGenerator**: Extensión específica para reportes de ventas
- **InventarioReportGenerator**: Extensión específica para reportes de inventario

**¿Por qué?**
- Permite **agregar nuevos tipos de reportes** sin modificar código existente
- Facilita la **escalabilidad** del sistema
- Mantiene **estabilidad** en el código base

```typescript
// ✅ CORRECTO: Abierto para extensión
abstract class ReportGenerator {
  abstract generate(data: any): Report;
}

class VentasReportGenerator extends ReportGenerator {
  generate(data: VentasData): Report { ... }
}
```

### 3. 🔄 **Liskov Substitution Principle (LSP)**
**Módulo:** `empleados/`

> *"Los objetos de una superclase deben ser reemplazables con objetos de sus subclases sin alterar el funcionamiento del programa"*

**Implementación:**
- **Empleado**: Interfaz base común
- **Manager**: Subtipo de empleado con capacidades adicionales
- **Developer**: Subtipo de empleado especializado

**¿Por qué?**
- Garantiza que las **subclases mantengan el contrato** de la clase base
- Permite **polimorfismo seguro**
- Facilita **extensiones futuras** del sistema

```typescript
// ✅ CORRECTO: Substitución segura
interface Empleado {
  calcularSalario(): number;
  obtenerInfo(): EmpleadoInfo;
}

class Manager implements Empleado {
  calcularSalario(): number { return this.salarioBase + this.bono; }
  obtenerInfo(): EmpleadoInfo { ... }
}
```

### 4. 🎯 **Interface Segregation Principle (ISP)**
**Módulo:** `pagos/`

> *"Los clientes no deberían verse obligados a depender de interfaces que no utilizan"*

**Implementación:**
- **IPagoOnline**: Interfaz específica para pagos en línea
- **IPagoOffline**: Interfaz específica para pagos offline
- **PagoService**: Utiliza múltiples interfaces especializadas

**¿Por qué?**
- Evita **interfaces "gordas"** con métodos innecesarios
- Mejora la **cohesión** y reduce el **acoplamiento**
- Facilita **implementaciones específicas**

```typescript
// ✅ CORRECTO: Interfaces segregadas
interface IPagoOnline {
  procesarPagoTarjeta(data: TarjetaData): Promise<Resultado>;
  validarSeguridad(token: string): boolean;
}

interface IPagoOffline {
  procesarPagoEfectivo(monto: number): Resultado;
  generarRecibo(): Recibo;
}
```

### 5. 🔀 **Dependency Inversion Principle (DIP)**
**Módulo:** `notificaciones/`

> *"Los módulos de alto nivel no deben depender de módulos de bajo nivel. Ambos deben depender de abstracciones"*

**Implementación:**
- **INotificationChannel**: Abstracción para canales de notificación
- **EmailNotification**: Implementación concreta para email
- **SMSNotification**: Implementación concreta para SMS
- **NotificacionesService**: Depende de abstracciones, no de implementaciones

**¿Por qué?**
- **Desacopla** los módulos de alto nivel de las implementaciones específicas
- Facilita **testing** con mocks
- Permite **cambiar implementaciones** sin afectar la lógica de negocio

```typescript
// ✅ CORRECTO: Dependencia de abstracciones
@Injectable()
export class NotificacionesService {
  constructor(
    @Inject('NOTIFICATION_CHANNELS')
    private channels: INotificationChannel[]
  ) {}
  
  async enviar(notificacion: NotificacionDto) {
    const channel = this.getChannel(notificacion.canal);
    return await channel.enviar(notificacion);
  }
}
```

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **NestJS** | 11.0.10 | Framework principal para la API |
| **TypeScript** | 5.x | Tipado estático y programación orientada a objetos |
| **MongoDB** | 6.x | Base de datos NoSQL para persistencia |
| **Mongoose** | 8.x | ODM para MongoDB con validaciones |
| **class-validator** | 0.14.x | Validación de DTOs y datos de entrada |
| **class-transformer** | 0.5.x | Transformación y serialización de datos |

---

## 📁 Estructura del Proyecto

```
src/
├── main.ts                          # Punto de entrada de la aplicación
├── app.module.ts                     # Módulo principal
├── common/                           # Utilidades compartidas
│   ├── interface/                    # Interfaces globales
│   ├── utils/                        # Funciones utilitarias
│   ├── controllers/                  # Controladores compartidos (health, info)
│   ├── services/                     # Servicios compartidos (health, seed)
│   └── mocks/                        # Datos de prueba para seeding
├── config/                           # Configuraciones
│   └── database.module.ts            # Configuración de MongoDB
├── single-responsability/            # 📋 SRP - Gestión de personas
│   ├── dto/                          # Data Transfer Objects
│   ├── personas/                     # Módulo de personas
│   └── schema/                       # Esquemas de MongoDB
├── open-closed/                      # 🔐 OCP - Sistema de reportes
│   ├── dto/
│   ├── resportes/                    # Módulo de reportes
│   └── schema/
├── liskov/                           # 🔄 LSP - Gestión de empleados
│   ├── dto/
│   ├── empleados/                    # Módulo de empleados
│   └── schema/
├── interface-integration/            # 🎯 ISP - Sistema de pagos
│   ├── dto/
│   ├── pagos/                        # Módulo de pagos
│   └── schema/
└── dependency-inversion/             # 🔀 DIP - Sistema de notificaciones
    ├── dto/
    ├── notificaciones/               # Módulo de notificaciones
    └── schema/
```

---

## 🚀 Instalación y Configuración

### Prerrequisitos
- **Node.js** v18 o superior
- **MongoDB** v6.0 o superior
- **npm** o **yarn**

### 1 Instalar dependencias
```bash
npm install
```