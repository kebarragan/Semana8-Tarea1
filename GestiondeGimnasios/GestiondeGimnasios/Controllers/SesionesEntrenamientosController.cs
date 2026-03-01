using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestiondeGimnasios.Models;
using GestiondeGimnasios.Models.Dto.Request;

namespace GestiondeGimnasios.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SesionesEntrenamientosController : ControllerBase
    {
        private readonly DbGimnasiosContext _context;

        public SesionesEntrenamientosController(DbGimnasiosContext context)
        {
            _context = context;
        }

        // GET: api/SesionesEntrenamientos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SesionesEntrenamiento>>> GetSesionesEntrenamiento()
        {
            return await _context.SesionesEntrenamiento.ToListAsync();
        }

        // GET: api/SesionesEntrenamientos/5
        [HttpGet("{id}")]
        public async Task<ActionResult<SesionesEntrenamiento>> GetSesionesEntrenamiento(int id)
        {
            var sesionesEntrenamiento = await _context.SesionesEntrenamiento.FindAsync(id);

            if (sesionesEntrenamiento == null)
            {
                return NotFound();
            }

            return sesionesEntrenamiento;
        }

        // PUT: api/SesionesEntrenamientos/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSesionesEntrenamiento(int id, SesionesEntrenamiento sesionesEntrenamiento)
        {
            if (id != sesionesEntrenamiento.Id)
            {
                return BadRequest();
            }
            var nuevasesion = new SesionesEntrenamiento
            {
                Id = id,
                Titulo = sesionesEntrenamiento.Titulo,
                FechaHoraInicio = sesionesEntrenamiento.FechaHoraInicio,
                DuracionMinutos = sesionesEntrenamiento.DuracionMinutos,
                Lugar = sesionesEntrenamiento.Lugar,
                EntrenadorId = sesionesEntrenamiento.EntrenadorId,

            };
            _context.Entry(nuevasesion).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SesionesEntrenamientoExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/SesionesEntrenamientos
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<SesionesEntrenamiento>> PostSesionesEntrenamiento(SesionesDto sesionesEntrenamiento)
        {
            var nuevasesion = new SesionesEntrenamiento
            {
                Titulo = sesionesEntrenamiento.Titulo,
                FechaHoraInicio = sesionesEntrenamiento.FechaHoraInicio,
                DuracionMinutos = sesionesEntrenamiento.DuracionMinutos,
                Lugar = sesionesEntrenamiento.Lugar,
                EntrenadorId = sesionesEntrenamiento.EntrenadorId,

            };
            _context.SesionesEntrenamiento.Add(nuevasesion);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetSesionesEntrenamiento", new { id = nuevasesion.Id }, sesionesEntrenamiento);
        }

        // DELETE: api/SesionesEntrenamientos/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSesionesEntrenamiento(int id)
        {
            var sesionesEntrenamiento = await _context.SesionesEntrenamiento.FindAsync(id);
            if (sesionesEntrenamiento == null)
            {
                return NotFound();
            }

            _context.SesionesEntrenamiento.Remove(sesionesEntrenamiento);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool SesionesEntrenamientoExists(int id)
        {
            return _context.SesionesEntrenamiento.Any(e => e.Id == id);
        }
    }
}
