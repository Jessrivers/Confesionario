using ConcesionariaAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Stripe.Checkout;

namespace ConcesionariaAPI.Controllers
{
    public class SolicitudPago
    {
        public string NoSerie { get; set; } = null!;
        public string NoCliente { get; set; } = null!;
    }

    [ApiController]
    [Route("api/Pagos")]
    public class PagosController : ControllerBase
    {
        private readonly ConcesionariaDbContext db;
        private readonly IConfiguration config;

        public PagosController(ConcesionariaDbContext db, IConfiguration config)
        {
            this.db = db;
            this.config = config;
        }

        // Crea la sesión de Stripe Checkout; el precio sale de la BD, nunca del front
        [HttpPost("CrearSesion")]
        public async Task<ActionResult> CrearSesion(SolicitudPago solicitud)
        {
            var carro = await db.Carros.FindAsync(solicitud.NoSerie);
            if (carro is null)
                return NotFound("El carro no existe");
            if (await db.Ventas.AnyAsync(v => v.NoSerie == solicitud.NoSerie))
                return Conflict("Este carro ya fue vendido");
            if (!await db.Clientes.AnyAsync(c => c.NoCliente == solicitud.NoCliente))
                return BadRequest("El cliente no existe");

            var front = config["Stripe:UrlFront"];
            var opciones = new SessionCreateOptions
            {
                Mode = "payment",
                LineItems = new List<SessionLineItemOptions>
                {
                    new SessionLineItemOptions
                    {
                        Quantity = 1,
                        PriceData = new SessionLineItemPriceDataOptions
                        {
                            Currency = "mxn",
                            UnitAmount = (long)(carro.Precio * 100), // Stripe cobra en centavos
                            ProductData = new SessionLineItemPriceDataProductDataOptions
                            {
                                Name = carro.Modelo + " " + carro.Anio,
                            },
                        },
                    },
                },
                Metadata = new Dictionary<string, string>
                {
                    { "noSerie", carro.NoSerie },
                    { "noCliente", solicitud.NoCliente },
                },
                SuccessUrl = front + "/pago-exitoso?session_id={CHECKOUT_SESSION_ID}",
                CancelUrl = front + "/carros/" + carro.NoSerie,
            };

            var sesion = await new SessionService().CreateAsync(opciones);
            return Ok(new { url = sesion.Url });
        }

        // Al regresar de Stripe: se le pregunta a Stripe si se pagó y se registra la venta
        [HttpPost("Confirmar")]
        public async Task<ActionResult<Ventas>> Confirmar(string sessionId)
        {
            var sesion = await new SessionService().GetAsync(sessionId);
            if (sesion.PaymentStatus != "paid")
                return BadRequest("El pago no se completó");

            var noSerie = sesion.Metadata["noSerie"];
            var noCliente = sesion.Metadata["noCliente"];

            // Si recargan la página no se duplica la venta
            var existente = await db.Ventas.AsNoTracking().FirstOrDefaultAsync(v => v.NoSerie == noSerie);
            if (existente is not null)
                return existente;

            var carro = await db.Carros.FindAsync(noSerie);
            if (carro is null)
                return NotFound("El carro no existe");

            var venta = new Ventas
            {
                NoVenta = await SiguienteNoVenta(),
                NoSerie = noSerie,
                NoCliente = noCliente,
                NoVendedor = config["Stripe:NoVendedorEnLinea"]!,
                Fecha = DateTime.Now,
                Precio = carro.Precio,
            };

            await db.Ventas.AddAsync(venta);
            await db.SaveChangesAsync();
            return venta;
        }

        // Mismo formato que los datos de ejemplo: VTA0000001
        private async Task<string> SiguienteNoVenta()
        {
            var n = await db.Ventas.CountAsync() + 1;
            while (await db.Ventas.AnyAsync(v => v.NoVenta == "VTA" + n.ToString("D7")))
                n++;
            return "VTA" + n.ToString("D7");
        }
    }
}
