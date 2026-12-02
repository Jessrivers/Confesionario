using System.Text.Json;
using ConcesionariaAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ConcesionariaAPI.Controllers
{
    public class PreguntaAsistente
    {
        public string Mensaje { get; set; } = null!;
    }

    // Automatización con IA: recomienda carros del inventario real según lo que pide el cliente
    [ApiController]
    [Route("api/Asistente")]
    public class AsistenteController : ControllerBase
    {
        private readonly ConcesionariaDbContext db;
        private readonly IConfiguration config;
        private readonly IHttpClientFactory httpFactory;

        public AsistenteController(ConcesionariaDbContext db, IConfiguration config, IHttpClientFactory httpFactory)
        {
            this.db = db;
            this.config = config;
            this.httpFactory = httpFactory;
        }

        [HttpPost("Recomendar")]
        public async Task<ActionResult> Recomendar(PreguntaAsistente pregunta)
        {
            if (string.IsNullOrWhiteSpace(pregunta.Mensaje) || pregunta.Mensaje.Length > 500)
                return BadRequest("Escribe qué carro buscas (máximo 500 caracteres)");

            var apiKey = config["Gemini:ApiKey"];
            if (string.IsNullOrEmpty(apiKey))
                return StatusCode(500, "Falta configurar la clave de Gemini en la API");

            // Solo carros que no se han vendido
            var carros = await db.Carros.AsNoTracking()
                .Include(c => c.IdMarcaNavigation)
                .Include(c => c.IdSucursalNavigation)
                .Where(c => c.Ventas == null)
                .ToListAsync();
            if (carros.Count == 0)
                return Ok(new { respuesta = "Por ahora no tenemos carros disponibles." });

            var inventario = string.Join("\n", carros.Select(c =>
                $"- {c.NoSerie}: {c.IdMarcaNavigation?.NombreMarca} {c.Modelo} {c.Anio}, tipo {c.Tipo}, " +
                $"color {c.Color ?? "sin dato"}, ${c.Precio:N0} MXN, sucursal {c.IdSucursalNavigation?.Nombre}"));

            var instrucciones =
                "Eres el asistente de ventas de una concesionaria. Responde en español, breve y amable. " +
                "Recomienda de 1 a 3 carros SOLO de este inventario, di por qué encajan y menciona su número de serie. " +
                "Si ninguno encaja, dilo y sugiere el más cercano. No inventes carros, precios ni datos.\n\n" +
                "Inventario disponible:\n" + inventario;

            var cuerpo = new
            {
                systemInstruction = new { parts = new[] { new { text = instrucciones } } },
                contents = new[] { new { role = "user", parts = new[] { new { text = pregunta.Mensaje } } } },
            };

            var http = httpFactory.CreateClient();
            var url = $"https://generativelanguage.googleapis.com/v1beta/models/{config["Gemini:Modelo"]}:generateContent";
            var solicitud = new HttpRequestMessage(HttpMethod.Post, url) { Content = JsonContent.Create(cuerpo) };
            solicitud.Headers.Add("x-goog-api-key", apiKey);

            var respuesta = await http.SendAsync(solicitud);
            if (!respuesta.IsSuccessStatusCode)
                return StatusCode(502, "El asistente no está disponible ahorita, intenta más tarde");

            using var json = JsonDocument.Parse(await respuesta.Content.ReadAsStringAsync());
            var texto = json.RootElement
                .GetProperty("candidates")[0]
                .GetProperty("content")
                .GetProperty("parts")[0]
                .GetProperty("text")
                .GetString();

            return Ok(new { respuesta = texto });
        }
    }
}
