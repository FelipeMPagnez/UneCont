using Microsoft.AspNetCore.Mvc;
using teste.Models;

namespace teste.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotasController : ControllerBase
    {
        private static List<NotaFiscal> _notas = new List<NotaFiscal>();
        private static int _contador = 1;
        private static bool _cresente = false;

        [HttpPost]
        public IActionResult CadastrarNota([FromBody] NotaFiscal nota)
        {
            (bool isValid, string errorMenssage) validacao = nota.Validar();
            if (!validacao.isValid)
                return BadRequest(new { message = validacao.errorMenssage });

            nota.NumeroNota = $"NF-{_contador++:D5}";

            _notas.Add(nota);

            return Ok(new
            {
                success = true,
                Message = "Nota cadastrada com sucesso.",
                Nota = nota
            });
        }

        [HttpGet]
        public IActionResult ListarNotas()
        {
            return Ok(_notas.OrderBy(n => n.NumeroNota));
        }

        [HttpGet("filtrar")]
        public IActionResult FiltrarNotas([FromQuery] string nomeCliente)
        {
            if (string.IsNullOrEmpty(nomeCliente))
                return Ok(_notas);

            return Ok(_notas.Where(nota => nota.NomeCliente.Contains(nomeCliente, StringComparison.OrdinalIgnoreCase))
                            .OrderBy(n => n.NumeroNota)
                            .ToList());
        }

        [HttpGet("ordenar")]
        public IActionResult OrdenarNotas()
        {
            _cresente = !_cresente;

            if (_cresente)
                return Ok(_notas.OrderBy(n => n.Valor).ToList());

            return Ok(_notas.OrderByDescending(n => n.Valor).ToList());
        }
    }
}
