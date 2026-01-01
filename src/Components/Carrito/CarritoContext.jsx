import React, { createContext, useContext, useState } from 'react';

const CarritoContext = createContext();

export const CarritoProvider = ({ children }) => {
    const [carrito, setCarrito] = useState([]);

    // Función para agrupar productos con el mismo nombre y precio
    // Útil para productos con diferentes estampas pero mismo modelo y precio
    const agruparProductosSimilares = (producto) => {
        const nombre = producto.nombre?.trim().toLowerCase() || '';
        const precio = Number(producto.precio) || 0;
        
        // Buscar todos los productos en el carrito con el mismo nombre y precio
        const productosSimilares = carrito.filter(p => 
            (p.nombre?.trim().toLowerCase() || '') === nombre && 
            (Number(p.precio) || 0) === precio
        );
        
        // Sumar las cantidades totales
        const cantidadTotal = productosSimilares.reduce((sum, p) => sum + (p.cantidad || 0), 0);
        
        // Usar los precios especiales del primer producto del grupo (deberían ser iguales)
        const primerProducto = productosSimilares[0] || producto;
        
        return {
            cantidadTotal,
            precio: precio,
            precio_x5: Number(primerProducto.precio_x5) || 0,
            precio_x10: Number(primerProducto.precio_x10) || 0,
            precio_x20: Number(primerProducto.precio_x20) || 0,
            precio_x30: Number(primerProducto.precio_x30) || 0,
            cantidadProducto: producto.cantidad || 0,
            productosEnGrupo: productosSimilares.length
        };
    };

    // Función para calcular el subtotal considerando packs y unidades sueltas
    // Los precios especiales son "packs" o "combos", no precios unitarios
    // Ahora agrupa productos con el mismo nombre y precio
    const calcularSubtotal = (producto) => {
        const grupo = agruparProductosSimilares(producto);
        const cantidadTotal = grupo.cantidadTotal;
        const precio = grupo.precio;
        const precioX5 = grupo.precio_x5;
        const precioX10 = grupo.precio_x10;
        const precioX20 = grupo.precio_x20;
        const precioX30 = grupo.precio_x30;

        let cantidadRestante = cantidadTotal;
        let totalGrupo = 0;

        // Prioridad: packs más grandes primero (x30 > x20 > x10 > x5)
        // Calcular cuántos packs de cada tamaño se pueden formar

        // Packs de 30
        if (precioX30 > 0 && cantidadRestante >= 30) {
            const packs30 = Math.floor(cantidadRestante / 30);
            totalGrupo += packs30 * precioX30;
            cantidadRestante = cantidadRestante % 30;
        }

        // Packs de 20
        if (precioX20 > 0 && cantidadRestante >= 20) {
            const packs20 = Math.floor(cantidadRestante / 20);
            totalGrupo += packs20 * precioX20;
            cantidadRestante = cantidadRestante % 20;
        }

        // Packs de 10
        if (precioX10 > 0 && cantidadRestante >= 10) {
            const packs10 = Math.floor(cantidadRestante / 10);
            totalGrupo += packs10 * precioX10;
            cantidadRestante = cantidadRestante % 10;
        }

        // Packs de 5
        if (precioX5 > 0 && cantidadRestante >= 5) {
            const packs5 = Math.floor(cantidadRestante / 5);
            totalGrupo += packs5 * precioX5;
            cantidadRestante = cantidadRestante % 5;
        }

        // Unidades sueltas al precio normal
        totalGrupo += cantidadRestante * precio;

        // Calcular el precio proporcional para este producto específico
        // Si hay múltiples productos en el grupo, distribuir el total proporcionalmente
        if (grupo.productosEnGrupo > 1 && cantidadTotal > 0) {
            // Calcular precio unitario promedio del grupo
            const precioUnitarioPromedio = totalGrupo / cantidadTotal;
            // Aplicar ese precio a la cantidad de este producto
            return precioUnitarioPromedio * grupo.cantidadProducto;
        }

        // Si es el único producto o no hay agrupación, calcular directamente
        return calcularSubtotalIndividual(grupo.cantidadProducto, precio, precioX5, precioX10, precioX20, precioX30);
    };

    // Función auxiliar para calcular subtotal de una cantidad individual
    const calcularSubtotalIndividual = (cantidad, precio, precioX5, precioX10, precioX20, precioX30) => {
        let cantidadRestante = cantidad;
        let total = 0;

        if (precioX30 > 0 && cantidadRestante >= 30) {
            const packs30 = Math.floor(cantidadRestante / 30);
            total += packs30 * precioX30;
            cantidadRestante = cantidadRestante % 30;
        }

        if (precioX20 > 0 && cantidadRestante >= 20) {
            const packs20 = Math.floor(cantidadRestante / 20);
            total += packs20 * precioX20;
            cantidadRestante = cantidadRestante % 20;
        }

        if (precioX10 > 0 && cantidadRestante >= 10) {
            const packs10 = Math.floor(cantidadRestante / 10);
            total += packs10 * precioX10;
            cantidadRestante = cantidadRestante % 10;
        }

        if (precioX5 > 0 && cantidadRestante >= 5) {
            const packs5 = Math.floor(cantidadRestante / 5);
            total += packs5 * precioX5;
            cantidadRestante = cantidadRestante % 5;
        }

        total += cantidadRestante * precio;
        return total;
    };

    // Función para obtener información detallada del cálculo (para mostrar en el carrito)
    // Ahora agrupa productos con el mismo nombre y precio
    const obtenerDetallePrecio = (producto) => {
        const grupo = agruparProductosSimilares(producto);
        const cantidadTotal = grupo.cantidadTotal;
        const precio = grupo.precio;
        const precioX5 = grupo.precio_x5;
        const precioX10 = grupo.precio_x10;
        const precioX20 = grupo.precio_x20;
        const precioX30 = grupo.precio_x30;

        let cantidadRestante = cantidadTotal;
        const detalle = {
            packs: [],
            unidadesSueltas: 0,
            precioUnitario: precio,
            tieneDescuento: false,
            cantidadTotal: cantidadTotal,
            cantidadProducto: grupo.cantidadProducto,
            productosEnGrupo: grupo.productosEnGrupo
        };

        // Packs de 30
        if (precioX30 > 0 && cantidadRestante >= 30) {
            const packs30 = Math.floor(cantidadRestante / 30);
            if (packs30 > 0) {
                detalle.packs.push({ cantidad: 30, cantidadPacks: packs30, precio: precioX30 });
                detalle.tieneDescuento = true;
            }
            cantidadRestante = cantidadRestante % 30;
        }

        // Packs de 20
        if (precioX20 > 0 && cantidadRestante >= 20) {
            const packs20 = Math.floor(cantidadRestante / 20);
            if (packs20 > 0) {
                detalle.packs.push({ cantidad: 20, cantidadPacks: packs20, precio: precioX20 });
                detalle.tieneDescuento = true;
            }
            cantidadRestante = cantidadRestante % 20;
        }

        // Packs de 10
        if (precioX10 > 0 && cantidadRestante >= 10) {
            const packs10 = Math.floor(cantidadRestante / 10);
            if (packs10 > 0) {
                detalle.packs.push({ cantidad: 10, cantidadPacks: packs10, precio: precioX10 });
                detalle.tieneDescuento = true;
            }
            cantidadRestante = cantidadRestante % 10;
        }

        // Packs de 5
        if (precioX5 > 0 && cantidadRestante >= 5) {
            const packs5 = Math.floor(cantidadRestante / 5);
            if (packs5 > 0) {
                detalle.packs.push({ cantidad: 5, cantidadPacks: packs5, precio: precioX5 });
                detalle.tieneDescuento = true;
            }
            cantidadRestante = cantidadRestante % 5;
        }

        // Unidades sueltas (calculadas sobre el total del grupo)
        detalle.unidadesSueltas = cantidadRestante;

        return detalle;
    };

    const agregarProducto = (producto) => {
        setCarrito((prev) => {
            const existe = prev.find((p) => p.id === producto.id);
            if (existe) {
                return prev.map((p) =>
                    p.id === producto.id ? { 
                        ...p, 
                        cantidad: p.cantidad + 1,
                        // Actualizar precios especiales si están disponibles en el nuevo producto
                        precio_x5: producto.precio_x5 !== undefined ? producto.precio_x5 : p.precio_x5,
                        precio_x10: producto.precio_x10 !== undefined ? producto.precio_x10 : p.precio_x10,
                        precio_x20: producto.precio_x20 !== undefined ? producto.precio_x20 : p.precio_x20,
                        precio_x30: producto.precio_x30 !== undefined ? producto.precio_x30 : p.precio_x30,
                    } : p
                );
            } else {
                // Si el producto tiene talles, seleccionar el primero por defecto
                let talleSeleccionado = null;
                if (producto.talles && producto.talles.trim()) {
                    const tallesArray = producto.talles.split(',').map(t => t.trim());
                    talleSeleccionado = tallesArray[0];
                }
                
                return [...prev, { 
                    ...producto, 
                    cantidad: 1,
                    talleSeleccionado: talleSeleccionado
                }];
            }
        });
    };

    const quitarProducto = (id) => {
        setCarrito((prev) => prev.filter((p) => p.id !== id));
    };

    const actualizarTalle = (id, talle) => {
        setCarrito((prev) => 
            prev.map((p) => 
                p.id === id ? { ...p, talleSeleccionado: talle } : p
            )
        );
    };

    const actualizarCantidad = (id, cantidad) => {
        if (cantidad <= 0) {
            quitarProducto(id);
            return;
        }
        setCarrito((prev) => 
            prev.map((p) => 
                p.id === id ? { ...p, cantidad } : p
            )
        );
    };

    const vaciarCarrito = () => setCarrito([]);

    // Calcular el total agrupando productos similares para evitar duplicar cálculos
    const total = (() => {
        const productosProcesados = new Set();
        let totalCalculado = 0;
        
        carrito.forEach(producto => {
            const clave = `${producto.nombre?.trim().toLowerCase()}_${Number(producto.precio) || 0}`;
            
            // Solo calcular una vez por grupo de productos similares
            if (!productosProcesados.has(clave)) {
                productosProcesados.add(clave);
                const grupo = agruparProductosSimilares(producto);
                const precio = grupo.precio;
                const precioX5 = grupo.precio_x5;
                const precioX10 = grupo.precio_x10;
                const precioX20 = grupo.precio_x20;
                const precioX30 = grupo.precio_x30;
                totalCalculado += calcularSubtotalIndividual(grupo.cantidadTotal, precio, precioX5, precioX10, precioX20, precioX30);
            }
        });
        
        return totalCalculado;
    })();

    return (
        <CarritoContext.Provider value={{ 
            carrito, 
            agregarProducto, 
            quitarProducto, 
            actualizarTalle,
            actualizarCantidad,
            vaciarCarrito, 
            total,
            calcularSubtotal,
            obtenerDetallePrecio
        }}>
            {children}
        </CarritoContext.Provider>
    );
};

export const useCarrito = () => useContext(CarritoContext); 