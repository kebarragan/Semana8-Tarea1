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
    public class MiembrosController : ControllerBase
    {
        private readonly DbGimnasiosContext _context;

        public MiembrosController(DbGimnasiosContext context)
        {
            _context = context;
        }

        // GET: api/Miembro
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Miembro>>> GetMiembros()
        {
            return await _context.Miembros.ToListAsync();
        }

        // GET: api/Miembro/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Miembro>> GetMiembro(int id)
        {
            var miembro = await _context.Miembros.FindAsync(id);

            if (miembro == null)
            {
                return NotFound();
            }

            return miembro;
        }

        // PUT: api/Miembro/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutMiembro(int id, Miembro miembro)
        {
            if (id != miembro.Id)
            {
                return BadRequest();
            }
            var nuevomiembro = new Miembro
            {
                Id = id,
                Nombre = miembro.Nombre,
                Apellido = miembro.Apellido,
                FechaNacimiento = miembro.FechaNacimiento,
                TipoMembresia = miembro.TipoMembresia,
            };
            _context.Entry(nuevomiembro).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MiembroExists(id))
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

        // POST: api/Miembro
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Miembro>> PostMiembro(MiembrosDto miembro)
        {
            var nuevomiembro = new Miembro
            {
                Nombre = miembro.Nombre,
                Apellido = miembro.Apellido,
                FechaNacimiento = miembro.FechaNacimiento,
                TipoMembresia = miembro.TipoMembresia,
            };
            _context.Miembros.Add(nuevomiembro);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetMiembro", new { id = nuevomiembro.Id }, miembro);
        }

        // DELETE: api/Miembro/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMiembro(int id)
        {
            var miembro = await _context.Miembros.FindAsync(id);
            if (miembro == null)
            {
                return NotFound();
            }

            _context.Miembros.Remove(miembro);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool MiembroExists(int id)
        {
            return _context.Miembros.Any(e => e.Id == id);
        }
    }
}
