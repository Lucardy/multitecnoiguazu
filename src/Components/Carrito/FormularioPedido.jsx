import React, { useState } from 'react';
import { FaWhatsapp, FaCopy } from 'react-icons/fa';
import { useCarrito } from './CarritoContext';
import './FormularioPedido.css';

const FormularioPedido = ({ carrito, total }) => {
  const { obtenerDetallePrecio, calcularSubtotal } = useCarrito();
  const [formData, setFormData] = useState({
    tipoEnvio: 'retiro',
    nombre: '',
    telefono: '',
    provincia: '',
    localidad: '',
    calle: '',
    numero: '',
    codigoPostal: '',
    aclaraciones: '',
    metodoPago: 'efectivo'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generarMensajePedido = () => {
    // Agrupar productos similares para mostrar el desglose correcto
    const productosAgrupados = new Map();
    
    carrito.forEach(item => {
      const clave = `${item.nombre?.trim().toLowerCase()}_${Number(item.precio) || 0}`;
      
      if (!productosAgrupados.has(clave)) {
        productosAgrupados.set(clave, []);
      }
      productosAgrupados.get(clave).push(item);
    });
    
    const productos = [];
    
    productosAgrupados.forEach((itemsGrupo, clave) => {
      const primerItem = itemsGrupo[0];
      const detalle = obtenerDetallePrecio(primerItem);
      const precioNormal = Number(primerItem.precio) || 0;
      
      // Si hay múltiples productos en el grupo, mostrar información de agrupación
      const tieneAgrupacion = itemsGrupo.length > 1;
      const cantidadTotalGrupo = itemsGrupo.reduce((sum, item) => sum + (item.cantidad || 0), 0);
      
      let grupoTexto = '';
      
      if (tieneAgrupacion) {
        grupoTexto += `*${primerItem.nombre}* (Agrupado - Total: ${cantidadTotalGrupo} unidades)\n`;
        itemsGrupo.forEach((item, index) => {
          grupoTexto += `  • Variante ${index + 1}: x${item.cantidad}`;
          if (item.talleSeleccionado) {
            grupoTexto += ` - Talle: ${item.talleSeleccionado}`;
          }
          grupoTexto += '\n';
        });
      } else {
        grupoTexto += `- ${primerItem.nombre} x${primerItem.cantidad}`;
        if (primerItem.talleSeleccionado) {
          grupoTexto += ` - Talle: ${primerItem.talleSeleccionado}`;
        }
        grupoTexto += '\n';
      }
      
      // Mostrar desglose de packs (calculado sobre el total del grupo)
      if (detalle.tieneDescuento) {
        grupoTexto += '  Desglose:\n';
        
        detalle.packs.forEach(pack => {
          const totalPack = pack.cantidadPacks * pack.precio;
          grupoTexto += `  • ${pack.cantidadPacks} pack${pack.cantidadPacks > 1 ? 's' : ''} de ${pack.cantidad} unidades: $${totalPack.toLocaleString('es-AR', { minimumFractionDigits: 2 })}\n`;
        });
        
        if (detalle.unidadesSueltas > 0) {
          const totalSueltas = detalle.unidadesSueltas * precioNormal;
          grupoTexto += `  • ${detalle.unidadesSueltas} unidad${detalle.unidadesSueltas > 1 ? 'es' : ''} suelta${detalle.unidadesSueltas > 1 ? 's' : ''}: $${totalSueltas.toLocaleString('es-AR', { minimumFractionDigits: 2 })}\n`;
        }
        
        // Calcular subtotal del grupo
        const subtotalGrupo = itemsGrupo.reduce((sum, item) => sum + calcularSubtotal(item), 0);
        grupoTexto += `  Subtotal del grupo: $${subtotalGrupo.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
      } else {
        grupoTexto += `  Precio unitario: $${precioNormal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}\n`;
        const subtotalGrupo = itemsGrupo.reduce((sum, item) => sum + calcularSubtotal(item), 0);
        grupoTexto += `  Subtotal del grupo: $${subtotalGrupo.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`;
      }
      
      productos.push(grupoTexto);
    });
    
    const productosTexto = productos.join('\n\n');

    const metodoPagoTexto = {
      efectivo: 'Efectivo',
      transferencia: 'Transferencia'
    }[formData.metodoPago];

    const tipoEnvioTexto = {
      domicilio: 'Envío a Domicilio',
      sucursal: 'Envío a Sucursal',
      retiro: 'Retiro por Oficina Comercial'
    }[formData.tipoEnvio];

    let mensaje = `*Nuevo Pedido*\n\n*Productos:*\n${productosTexto}\n\n*Total:* $${total.toLocaleString('es-AR', { minimumFractionDigits: 2 })}\n\n*Tipo de Envío:*\n${tipoEnvioTexto}\n\n*Datos del Cliente:*\n- Nombre: ${formData.nombre}\n- Teléfono: ${formData.telefono}\n\n`;

    if (formData.tipoEnvio !== 'retiro') {
      mensaje += `*Dirección de Envío:*\n- Provincia: ${formData.provincia}\n- Localidad: ${formData.localidad}\n- Calle: ${formData.calle} ${formData.numero}\n- Código Postal: ${formData.codigoPostal}\n\n`;
    }

    mensaje += `*Aclaraciones:*\n${formData.aclaraciones}\n\n*Método de Pago:*\n${metodoPagoTexto}`;

    return mensaje;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mensaje = generarMensajePedido();
    const numeroWhatsApp = '5493757682192'; // Número actualizado
    const whatsappUrl = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCopyOrder = () => {
    const mensaje = generarMensajePedido();
    navigator.clipboard.writeText(mensaje)
      .then(() => {
        alert('Pedido copiado al portapapeles');
      })
      .catch(err => {
        console.error('Error al copiar el texto: ', err);
        alert('Error al copiar el pedido');
      });
  };

  return (
    <form className="checkout-form" onSubmit={handleSubmit}>
      <h3>Información de Envío</h3>
      
      <div className="form-group">
        <label>Tipo de Envío *</label>
        <div className="shipping-methods">
          <label className="shipping-method">
            <input
              type="radio"
              name="tipoEnvio"
              value="retiro"
              checked={formData.tipoEnvio === 'retiro'}
              onChange={handleInputChange}
            />
            Retiro por Oficina Comercial
          </label>
          <label className="shipping-method">
            <input
              type="radio"
              name="tipoEnvio"
              value="domicilio"
              checked={formData.tipoEnvio === 'domicilio'}
              onChange={handleInputChange}
            />
            Envío a Domicilio
          </label>
          <label className="shipping-method">
            <input
              type="radio"
              name="tipoEnvio"
              value="sucursal"
              checked={formData.tipoEnvio === 'sucursal'}
              onChange={handleInputChange}
            />
            Envío a Sucursal
          </label>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="nombre">Nombre Completo *</label>
        <input
          type="text"
          id="nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="telefono">Teléfono *</label>
        <input
          type="tel"
          id="telefono"
          name="telefono"
          value={formData.telefono}
          onChange={handleInputChange}
          required
        />
      </div>

      {(formData.tipoEnvio === 'domicilio' || formData.tipoEnvio === 'sucursal') && (
        <>
          <h3>Dirección de Envío</h3>
          
          <div className="form-group">
            <label htmlFor="provincia">Provincia *</label>
            <input
              type="text"
              id="provincia"
              name="provincia"
              value={formData.provincia}
              onChange={handleInputChange}
              required={formData.tipoEnvio !== 'retiro'}
            />
          </div>

          <div className="form-group">
            <label htmlFor="localidad">Localidad *</label>
            <input
              type="text"
              id="localidad"
              name="localidad"
              value={formData.localidad}
              onChange={handleInputChange}
              required={formData.tipoEnvio !== 'retiro'}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="calle">Calle *</label>
              <input
                type="text"
                id="calle"
                name="calle"
                value={formData.calle}
                onChange={handleInputChange}
                required={formData.tipoEnvio !== 'retiro'}
              />
            </div>

            <div className="form-group">
              <label htmlFor="numero">Número *</label>
              <input
                type="text"
                id="numero"
                name="numero"
                value={formData.numero}
                onChange={handleInputChange}
                required={formData.tipoEnvio !== 'retiro'}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="codigoPostal">Código Postal *</label>
            <input
              type="text"
              id="codigoPostal"
              name="codigoPostal"
              value={formData.codigoPostal}
              onChange={handleInputChange}
              required={formData.tipoEnvio !== 'retiro'}
            />
          </div>
        </>
      )}

      <div className="form-group">
        <label htmlFor="aclaraciones">Aclaraciones</label>
        <textarea
          id="aclaraciones"
          name="aclaraciones"
          value={formData.aclaraciones}
          onChange={handleInputChange}
          rows="3"
        />
      </div>

      <div className="form-group">
        <label>Método de Pago *</label>
        <div className="payment-methods">
          <label className="payment-method">
            <input
              type="radio"
              name="metodoPago"
              value="efectivo"
              checked={formData.metodoPago === 'efectivo'}
              onChange={handleInputChange}
            />
            Efectivo
          </label>
          <label className="payment-method">
            <input
              type="radio"
              name="metodoPago"
              value="transferencia"
              checked={formData.metodoPago === 'transferencia'}
              onChange={handleInputChange}
            />
            Transferencia
          </label>
        </div>
      </div>

      <div className="button-group">
        <button type="submit" className="whatsapp-button">
          <FaWhatsapp /> Enviar pedido por WhatsApp
        </button>
        <button type="button" className="copy-button" onClick={handleCopyOrder}>
          <FaCopy /> Copiar pedido
        </button>
      </div>
    </form>
  );
};

export default FormularioPedido; 