using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ConcesionariaAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ConcesionariaAPI.Controllers
{
    [ApiController]
    [Route("api/Graficas")]
    public class GraficasController : ControllerBase
    {
        private readonly ConcesionariaDbContext db;

        public GraficasController(ConcesionariaDbContext db)
        {
            this.db = db;
        }

        [HttpGet("CarrosPorTipo")]
        public async Task<ActionResult> GetCarrosPorTipo()
        {
            var carros = await db.Carros.CountAsync(c => c.Tipo == "Carro");
            var camionetas = await db.Carros.CountAsync(c => c.Tipo == "Camioneta");
            return Ok(new { carros, camionetas });
        }

        [HttpGet("CarrosPorMarca")]
        public async Task<ActionResult> GetCarrosPorMarca()
        {
            var datos = await db.Marcas.Select(m => new { m.NombreMarca, total = m.Carros.Count }).ToListAsync();
            return Ok(datos);
        }

        [HttpGet("CarrosPorSucursal")]
        public async Task<ActionResult> GetCarrosPorSucursal()
        {
            var datos = await db.Sucursales.Select(s => new { s.Nombre, total = s.Carros.Count }).ToListAsync();
            return Ok(datos);
        }
    }
}
