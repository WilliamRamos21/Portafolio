-- =============================================
-- SISTEMA DE VENTAS
-- BASE DE DATOS: VentasDB
-- SQL SERVER
-- =============================================

CREATE DATABASE VentasRamos;
GO

USE VentasRamos;
GO

-- 1. TABLA CLIENTES
CREATE TABLE Clientes (
    dni VARCHAR(8) PRIMARY KEY,
    nombres VARCHAR(50) NOT NULL,
    apellidos VARCHAR(50) NOT NULL,
    telefono VARCHAR(15),
    direccion VARCHAR(100),

    CONSTRAINT CK_Clientes_DNI
    CHECK (LEN(dni) = 8 AND dni NOT LIKE '%[^0-9]%')
);
GO

-- 2. TABLA PRODUCTOS
CREATE TABLE Productos (
    idProducto INT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL,

    CONSTRAINT CK_Productos_Precio CHECK (precio >= 0),
    CONSTRAINT CK_Productos_Stock CHECK (stock >= 0)
);
GO

-- 3. TABLA VENTAS
CREATE TABLE Ventas (
    idVenta INT IDENTITY(1,1) PRIMARY KEY,
    dni VARCHAR(8) NOT NULL,
    fechaVenta DATETIME DEFAULT GETDATE(),
    total DECIMAL(12,2) DEFAULT 0,

    CONSTRAINT FK_Ventas_Clientes
    FOREIGN KEY (dni) REFERENCES Clientes(dni),

    CONSTRAINT CK_Ventas_Total CHECK (total >= 0)
);
GO

-- 4. TABLA DETALLE DE VENTAS
CREATE TABLE DetalleVenta (
    idVenta INT NOT NULL,
    idProducto INT NOT NULL,
    cantidad INT NOT NULL,
    precioUnitario DECIMAL(10,2) NOT NULL,
    subtotal DECIMAL(12,2) NOT NULL,

    -- CLAVE PRIMARIA COMPUESTA
    CONSTRAINT PK_DetalleVenta
    PRIMARY KEY (idVenta, idProducto),

    CONSTRAINT FK_Detalle_Ventas
    FOREIGN KEY (idVenta)
    REFERENCES Ventas(idVenta),

    CONSTRAINT FK_Detalle_Productos
    FOREIGN KEY (idProducto)
    REFERENCES Productos(idProducto),

    CONSTRAINT CK_Detalle_Cantidad CHECK (cantidad > 0),
    CONSTRAINT CK_Detalle_Precio CHECK (precioUnitario >= 0),
    CONSTRAINT CK_Detalle_Subtotal CHECK (subtotal >= 0)
);
GO
---ingreso de clientes---
insert into Clientes values('10822566','Alejandro','Crisanto','988523578','Surco')
insert into Clientes values('10554433','Roberto','Cuellar','988582799','Chorrillos')
insert into Clientes values('10454511','Juana','Vera','995589745','Surquillo')
insert into Clientes values('10894725','Ismael','Puma','997855546','Villa el Salvador')
insert into Clientes values('10109856','Lucas','Ferreyra','995949121','San Bartolo')
select * from Clientes

---ingreso productos--
insert into productos values('101','teclado',49.99, 20)
insert into productos values('102','mouse',15, 30)
insert into productos values('103','monitor',350, 15)
insert into productos values('104','parlante',65, 40)
insert into productos values('105','impresora',480, 25)

---ingreso de ventas--
insert into VENTAS(dni,total) values('10822566',0)

---ingreso de detalles--
declare @idventa int=SCOPE_IDENTITY()
insert into DetalleVenta values(@idventa,101,2,49.99,99.98)

select * from Productos
select * from VENTAS
use VentasRamos

go
CREATE TABLE Vendedores (
    dni VARCHAR(8) PRIMARY KEY,
    nombres VARCHAR(50) NOT NULL,
    apellidos VARCHAR(50) NOT NULL,
    telefono VARCHAR(15),
    correo VARCHAR(100),

    CONSTRAINT CK_Vendedores_DNI
    CHECK (LEN(dni) = 8 AND dni NOT LIKE '%[^0-9]%')
);
GO

insert into vendedores values ('99887766','William','Ramos','998877665','Ramos_@gmail.com')
insert into vendedores values ('00112233','Sofia','Castro','667788998','Castro_@gmail.com')
insert into vendedores values ('33224411','Walter','Guzman','787878456','Guzman_@gmail.com')
insert into vendedores values ('55886622','Carlos','Mamani','457812568','Mamani_@gmail.com')

select * from Vendedores

use VentasRamos
GO

CREATE TABLE Usuarios (
    dni VARCHAR(8) PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    clave VARCHAR(15) NOT NULL,
   
    CONSTRAINT CK_Usuarios_DNI
    CHECK (LEN(dni) = 8 AND dni NOT LIKE '%[^0-9]%')
);
GO

insert into Usuarios values ('11111111','administrador','admin')
insert into Usuarios values ('22222222','supervisor','super')
insert into Usuarios values ('33333333','secretaria','secre')
SELECT * FROM Usuarios

use VentasRamos
GO

CREATE TABLE Motorizado (
    dni VARCHAR(8) PRIMARY KEY,
    nombres VARCHAR(50) NOT NULL,
    apellidos VARCHAR(50) NOT NULL,
    telefono VARCHAR(15),
    placa VARCHAR(15),
    brevete VARCHAR(15),

    CONSTRAINT CK_Motorizado_DNI 
    CHECK (LEN(dni) = 8 AND dni NOT LIKE '%[^0-9]%')
);
GO


INSERT INTO Motorizado (dni, nombres, apellidos, telefono, placa, brevete) VALUES 
('11111111', 'William', 'Ramos', '988195545', 'Ble638', 'Q10812540'),
('22222222', 'Fernando', 'Castro', '977195545', 'Bpa549', 'R40455640'),
('33333333', 'Guilliana', 'Benavides', '956564514', 'App385', 'E45461225');
GO


SELECT * FROM Motorizado;
