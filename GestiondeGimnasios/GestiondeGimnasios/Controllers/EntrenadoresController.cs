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
    public class EntrenadoresController : ControllerBase
    {
        private readonly DbGimnasiosContext _context;

        public EntrenadoresController(DbGimnasiosContext context)
        {
            _context = context;
        }

        // GET: api/Entrenadores
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Entrenadores>>> GetEntrenadores()
        {
            return await _context.Entrenadores.ToListAsync();
        }

        // GET: api/Entrenadores/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Entrenadores>> GetEntrenadores(int id)
        {
            var entrenadores = await _context.Entrenadores.FindAsync(id);

            if (entrenadores == null)
            {
                return NotFound();
            }

            return entrenadores;
        }

        // PUT: api/Entrenadores/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutEntrenadores(int id, EntrenadoresDto entrenadores)
        {

            if (id != entrenadores.Id)
            {
                return BadRequest();
            }
            var nuevoentrenador = new Entrenadores
            {
                Id = id,
                Nombre = entrenadores.Nombre,
                Especialidad = entrenadores.Especialidad,
                Telefono = entrenadores.Telefono,
                Email = entrenadores.Email,
            };
            _context.Entry(nuevoentrenador).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!EntrenadoresExists(id))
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

        // POST: api/Entrenadores
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Entrenadores>> PostEntrenadores(EntrenadoresDto entrenadores)
        {
            var nuevoentrenador = new Entrenadores
            {               
                Nombre = entrenadores.Nombre,
                Especialidad = entrenadores.Especialidad,
                Telefono = entrenadores.Telefono,
                Email = entrenadores.Email,
            };
            _context.Entrenadores.Add(nuevoentrenador);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetEntrenadores", new { id = nuevoentrenador.Id }, entrenadores);
        }

        // DELETE: api/Entrenadores/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEntrenadores(int id)
        {
            var entrenadores = await _context.Entrenadores.FindAsync(id);
            if (entrenadores == null)
            {
                return NotFound();
            }

            _context.Entrenadores.Remove(entrenadores);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool EntrenadoresExists(int id)
        {
            return _context.Entrenadores.Any(e => e.Id == id);
        }
    }
}
