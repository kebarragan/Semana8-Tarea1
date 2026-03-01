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
    public class InscripcionesSesionController : ControllerBase
    {
        private readonly DbGimnasiosContext _context;

        public InscripcionesSesionController(DbGimnasiosContext context)
        {
            _context = context;
        }

        // GET: api/InscripcionesSesion
        [HttpGet]
        public async Task<ActionResult<IEnumerable<InscripcionesSesion>>> GetInscripcionesSesion()
        {
            return await _context.InscripcionesSesion.ToListAsync();
        }

        // GET: api/InscripcionesSesion/5
        [HttpGet("{id}")]
        public async Task<ActionResult<InscripcionesSesion>> GetInscripcionesSesion(int id)
        {
            var inscripcionesSesion = await _context.InscripcionesSesion.FindAsync(id);

            if (inscripcionesSesion == null)
            {
                return NotFound();
            }

            return inscripcionesSesion;
        }

        // PUT: api/InscripcionesSesion/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutInscripcionesSesion(int id, InscripcionesSesionDto inscripcionesSesion)
        {
            if (id != inscripcionesSesion.Id)
            {
                return BadRequest();
            }
            var nuevainscripcion = new InscripcionesSesion
            {
                Id = id,
                MiembroId = inscripcionesSesion.MiembroId,
                SesionId = inscripcionesSesion.SesionId,
                FechaInscripcion = inscripcionesSesion.FechaInscripcion,
                Estado = inscripcionesSesion.Estado,
            };
            _context.Entry(nuevainscripcion).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!InscripcionesSesionExists(id))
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

        // POST: api/InscripcionesSesion
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<InscripcionesSesion>> PostInscripcionesSesion(InscripcionesSesionDto inscripcionesSesion)
        {
            var nuevainscripcion = new InscripcionesSesion
            {
                MiembroId = inscripcionesSesion.MiembroId,
                SesionId = inscripcionesSesion.SesionId,
                FechaInscripcion = inscripcionesSesion.FechaInscripcion,
                Estado = inscripcionesSesion.Estado, 
            };
            _context.InscripcionesSesion.Add(nuevainscripcion);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetInscripcionesSesion", new { id = nuevainscripcion.Id }, inscripcionesSesion);
        }

        // DELETE: api/InscripcionesSesion/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteInscripcionesSesion(int id)
        {
            var inscripcionesSesion = await _context.InscripcionesSesion.FindAsync(id);
            if (inscripcionesSesion == null)
            {
                return NotFound();
            }

            _context.InscripcionesSesion.Remove(inscripcionesSesion);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool InscripcionesSesionExists(int id)
        {
            return _context.InscripcionesSesion.Any(e => e.Id == id);
        }
    }
}
