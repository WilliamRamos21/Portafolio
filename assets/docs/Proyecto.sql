

-- 1. CREACIÓN DE LA BASE DE DATOS
CREATE DATABASE TechCore;
GO

USE TechCore;
GO

-- 2. CREACIÓN DE LAS 6 TABLAS 

CREATE TABLE Categoria (
    Id_categoria int IDENTITY(1,1) PRIMARY KEY NOT NULL,
    Nombre_categoria varchar(50),
    Descripcion varchar(100)
);

CREATE TABLE Proveedor (
    Id_proveedor int IDENTITY(1,1) PRIMARY KEY NOT NULL,
    Razon_social varchar(80),
    RUC char(11),
    Telefono char(9),
    Direccion varchar(80)
);

CREATE TABLE Producto (
    Id_producto int IDENTITY(1,1) PRIMARY KEY NOT NULL,
    Descripcion varchar(80),
    Marca varchar(30),
    Precio money,
    Stock int,
    Id_categoria int,
    Id_proveedor int,
    CONSTRAINT FK_Producto_Categoria FOREIGN KEY (Id_categoria) REFERENCES Categoria(Id_categoria),
    CONSTRAINT FK_Producto_Proveedor FOREIGN KEY (Id_proveedor) REFERENCES Proveedor(Id_proveedor)
);

CREATE TABLE Cliente (
    Id_cliente int IDENTITY(1,1) PRIMARY KEY NOT NULL,
    Nombre varchar(30),
    Apellidos varchar(30),
    Direccion varchar(50),
    Telefono char(9)
);

CREATE TABLE Venta (
    Id_venta int IDENTITY(1,1) PRIMARY KEY NOT NULL,
    Fecha varchar(15),
    Metodo_pago varchar(30),
    Id_cliente int,
    CONSTRAINT FK_Venta_Cliente FOREIGN KEY (Id_cliente) REFERENCES Cliente(Id_cliente)
);

CREATE TABLE Detalle_Venta (
    Id_detalle int IDENTITY(1,1) PRIMARY KEY NOT NULL,
    Id_venta int,
    Id_producto int,
    Cantidad int,
    Precio_unitario money,
    CONSTRAINT FK_Detalle_Venta FOREIGN KEY (Id_venta) REFERENCES Venta(Id_venta),
    CONSTRAINT FK_Detalle_Producto FOREIGN KEY (Id_producto) REFERENCES Producto(Id_producto)
);
GO




-- 10 registros en Categoria
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Laptops', 'Equipos portatiles de estudio y oficina');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Procesadores', 'Unidades centrales de procesamiento CPU');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Tarjetas Graficas', 'Tarjetas de video dedicadas');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Memorias RAM', 'Modulos de memoria DDR4 y DDR5');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Almacenamiento', 'Discos solidos SSD y discos duros');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Monitores', 'Pantallas LED e IPS de alta definicion');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Placas Base', 'Tarjetas madre para PC de escritorio');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Fuentes de Poder', 'Fuentes certificadas para computadoras');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Perifericos', 'Teclados, mouse y audifonos');
INSERT INTO Categoria (Nombre_categoria, Descripcion) VALUES ('Cases', 'Gabinetes y torres para ensamblaje');

-- 10 registros en Proveedor
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('TechGlobal SAC', '20512345671', '987654321', 'Lima');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('Importaciones Andina SA', '20523456782', '987654322', 'Surco');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('Silicon Valley EIRL', '20534567893', '987654323', 'Miraflores');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('MegaHardware SAC', '20545678904', '987654324', 'Lince');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('CompuRed SRL', '20556789015', '987654325', 'San Isidro');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('Nexus Peru SAC', '20567890126', '987654326', 'Lurin');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('Intcomex Tecnologia SA', '20578901237', '987654327', 'Ate');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('Deltron Corporativo SAC', '20589012348', '987654328', 'San Borja');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('Maximus Gaming SAC', '20590123459', '987654329', 'Chorrillos');
INSERT INTO Proveedor (Razon_social, RUC, Telefono, Direccion) VALUES ('ElectroData SRL', '20501234560', '987654330', 'Barranco');

-- 10 registros en Producto
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Laptop ASUS ROG Strix', 'ASUS', 5400, 15, 1, 1);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Procesador Ryzen 7', 'AMD', 1850, 25, 2, 2);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Tarjeta RTX 4070', 'MSI', 2950, 12, 3, 3);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Memoria RAM 32GB', 'Corsair', 580, 40, 4, 4);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('SSD Samsung 1TB', 'Samsung', 460, 50, 5, 5);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Monitor LG 27 pulgadas', 'LG', 1120, 18, 6, 6);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Placa Base B650', 'ASUS', 920, 20, 7, 1);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Fuente Poder 850W', 'Corsair', 540, 30, 8, 4);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Teclado Mecanico Pro', 'Logitech', 490, 35, 9, 9);
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor) VALUES ('Laptop Lenovo ThinkPad', 'Lenovo', 3290, 22, 1, 8);

-- 10 registros en Cliente
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Juan', 'Barrientos Guerra', 'Lurin', '953120411');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Diana', 'Diaz Martinez', 'Surco', '914815922');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Luisa', 'Zapata Fernandez', 'Chorrillos', '976835133');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Fernando', 'Guerra Solis', 'Lima', '901433744');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Pedro', 'Bazan Palomino', 'Barranco', '953120455');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Fiorela', 'Guevara Cuevas', 'Surco', '953120466');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Felipe', 'Barrientos Guerra', 'Lurin', '953120477');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Ana', 'Diaz Martinez', 'Surco', '914815988');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Diego', 'Soto Pelaez', 'Chorrillos', '999898989');
INSERT INTO Cliente (Nombre, Apellidos, Direccion, Telefono) VALUES ('Miguel', 'Benitez Lujan', 'Lima', '988776655');

-- 10 registros en Venta
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/01', 'Efectivo', 1);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/02', 'Tarjeta', 2);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/03', 'Transferencia', 3);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/04', 'Efectivo', 4);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/05', 'Tarjeta', 5);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/06', 'Efectivo', 6);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/07', 'Transferencia', 7);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/08', 'Tarjeta', 8);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/09', 'Efectivo', 9);
INSERT INTO Venta (Fecha, Metodo_pago, Id_cliente) VALUES ('2026/11/10', 'Tarjeta', 10);

-- 10 registros en Detalle_Venta
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (1, 1, 1, 5400);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (2, 2, 1, 1850);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (3, 4, 1, 580);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (4, 3, 1, 2950);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (5, 5, 1, 460);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (6, 6, 1, 1120);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (7, 7, 1, 920);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (8, 8, 1, 540);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (9, 9, 1, 490);
INSERT INTO Detalle_Venta (Id_venta, Id_producto, Cantidad, Precio_unitario) VALUES (10, 10, 1, 3290);
GO




-- 1. SELECT
SELECT Id_producto, Descripcion, Marca, Precio, Stock 
FROM Producto;

-- 2. ORDER BY
SELECT * 
FROM Producto 
ORDER BY Precio DESC;

-- 3. LIKE
SELECT * 
FROM Producto 
WHERE Descripcion LIKE 'L%';

-- 4. GROUP BY
SELECT Direccion, COUNT(*) AS Total_Clientes 
FROM Cliente 
GROUP BY Direccion;

-- 5. INNER JOIN
SELECT 
    Venta.Id_venta, 
    Venta.Fecha, 
    Cliente.Nombre, 
    Cliente.Apellidos, 
    Producto.Descripcion, 
    Detalle_Venta.Cantidad, 
    Detalle_Venta.Precio_unitario
FROM Venta
INNER JOIN Cliente ON Venta.Id_cliente = Cliente.Id_cliente
INNER JOIN Detalle_Venta ON Venta.Id_venta = Detalle_Venta.Id_venta
INNER JOIN Producto ON Detalle_Venta.Id_producto = Producto.Id_producto;
GO

-- 5.  ÍNDICE 
CREATE NONCLUSTERED INDEX idx_cliente_apellidos
ON Cliente (Apellidos);
GO

EXEC sp_helpindex 'Cliente';
GO

-- 6.  VISTA 

CREATE VIEW v_ResumenVentas
AS
SELECT 
    v.Id_venta,
    v.Fecha,
    v.Metodo_pago,
    c.Nombre AS Nombre_Cliente,
    c.Apellidos AS Apellidos_Cliente,
    p.Descripcion AS Producto,
    p.Marca,
    dv.Cantidad,
    dv.Precio_unitario,
    (dv.Cantidad * dv.Precio_unitario) AS Total_Venta
FROM Venta v
INNER JOIN Cliente c ON v.Id_cliente = c.Id_cliente
INNER JOIN Detalle_Venta dv ON v.Id_venta = dv.Id_venta
INNER JOIN Producto p ON dv.Id_producto = p.Id_producto;
GO

-- Consultar la vista creada
SELECT * FROM v_ResumenVentas;
GO

-- 7.  TRIGGER 

CREATE TRIGGER tr_producto_registrado
ON Producto
FOR INSERT
AS
BEGIN
    PRINT 'Producto Registrado correctamente en TechNovaDB';
END;
GO

-- Prueba de ejecución del trigger
INSERT INTO Producto (Descripcion, Marca, Precio, Stock, Id_categoria, Id_proveedor)
VALUES ('Mouse Inalambrico Logitech G305', 'Logitech', 210, 30, 9, 9);
GO

-- Verificar el registro insertado
SELECT * FROM Producto;
GO
