using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using ConcesionariaAPI.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ConcesionariaAPI.Controllers
{
    public class LoginDatos
    {
        public string Correo { get; set; } = "";
        public string Password { get; set; } = "";
    }

    [ApiController]
    [Route("api/Auth")]
    public class AuthController : ControllerBase
    {
        private readonly ConcesionariaDbContext db;
        private readonly PasswordHasher<Cuentas> hasher = new PasswordHasher<Cuentas>();

        public AuthController(ConcesionariaDbContext db)
        {
            this.db = db;
        }

        [HttpPost("Registro")]
        public async Task<IActionResult> Registro(LoginDatos datos)
        {
            if (datos.Password.Length < 8)
                return BadRequest("La contraseña debe tener mínimo 8 caracteres");
            if (await db.Cuentas.AnyAsync(c => c.Correo == datos.Correo))
                return Conflict("Ya existe una cuenta con el correo indicado");

            var total = await db.Clientes.CountAsync();

            var cliente = new Clientes();
            cliente.NoCliente = "CLI" + (total + 1).ToString("D7");
            cliente.Nombre = "";
            cliente.Apellidos = "";
            cliente.Correo = datos.Correo;

            var cuenta = new Cuentas();
            cuenta.Correo = datos.Correo;
            cuenta.Rol = "Cliente";
            cuenta.NoCliente = cliente.NoCliente;
            cuenta.PasswordHash = hasher.HashPassword(cuenta, datos.Password);

            await db.Clientes.AddAsync(cliente);
            await db.Cuentas.AddAsync(cuenta);
            await db.SaveChangesAsync();
            return Ok(new { cuenta.Correo, cuenta.Rol, cuenta.NoCliente });
        }

        [HttpPost("Login")]
        public async Task<IActionResult> Login(LoginDatos datos)
        {
            var cuenta = await db.Cuentas.AsNoTracking().FirstOrDefaultAsync(c => c.Correo == datos.Correo);
            if (cuenta is null)
                return Unauthorized("Correo o contraseña incorrectos");

            var resultado = hasher.VerifyHashedPassword(cuenta, cuenta.PasswordHash, datos.Password);
            if (resultado == PasswordVerificationResult.Failed)
                return Unauthorized("Correo o contraseña incorrectos");

            return Ok(new { cuenta.Correo, cuenta.Rol, cuenta.NoCliente });
        }

        [HttpGet("Cuentas")]
        public async Task<ActionResult<List<Cuentas>>> GetCuentas()
        {
            var cuentas = await db.Cuentas.AsNoTracking().ToListAsync();
            cuentas.ForEach(c => c.PasswordHash = "");
            return cuentas;
        }

        [HttpPut("CambiarRol")]
        public async Task<IActionResult> CambiarRol(int id, string rol)
        {
            if (rol != "Admin" && rol != "Cliente")
                return BadRequest("El rol debe ser Admin o Cliente");

            var cuenta = await db.Cuentas.FindAsync(id);
            if (cuenta is null)
                return NotFound();

            cuenta.Rol = rol;
            await db.SaveChangesAsync();
            return NoContent();
        }
    }
}
