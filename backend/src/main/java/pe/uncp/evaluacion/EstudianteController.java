package pe.uncp.evaluacion;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;
import java.util.Map;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/students")
public class EstudianteController {
    private final EstudianteRepository estudiantes;

    public EstudianteController(EstudianteRepository estudiantes) {
        this.estudiantes = estudiantes;
    }

    public record EstudianteRequest(
        @NotBlank @Size(max = 20) String codigo,
        @NotBlank @Size(min = 8, max = 8) String dni,
        @NotBlank @Size(max = 100) String nombres,
        @NotBlank @Size(max = 100) String apellidos,
        @NotBlank @Email @Size(max = 150) String correoElectronico,
        @NotBlank @Size(max = 100) String carreraProfesional
    ) {}

    @GetMapping
    public List<Estudiante> listar() {
        return estudiantes.findAll();
    }

    @PostMapping
    public ResponseEntity<?> registrar(@Valid @RequestBody EstudianteRequest datos) {
        Estudiante estudiante = new Estudiante(
            datos.codigo(),
            datos.dni(),
            datos.nombres(),
            datos.apellidos(),
            datos.correoElectronico(),
            datos.carreraProfesional()
        );

        try {
            Estudiante guardado = estudiantes.save(estudiante);
            return ResponseEntity.status(201).body(guardado);
        } catch (DataIntegrityViolationException ex) {
            return ResponseEntity.status(409)
                .body(Map.of("mensaje", "El codigo, DNI o correo electronico ya existe"));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> actualizar(
            @PathVariable Long id,
            @Valid @RequestBody EstudianteRequest datos) {
        return estudiantes.findById(id)
            .map(estudiante -> {
                estudiante.actualizar(
                    datos.codigo(),
                    datos.dni(),
                    datos.nombres(),
                    datos.apellidos(),
                    datos.correoElectronico(),
                    datos.carreraProfesional()
                );
                try {
                    return ResponseEntity.ok(estudiantes.save(estudiante));
                } catch (DataIntegrityViolationException ex) {
                    return ResponseEntity.status(409)
                        .body(Map.of("mensaje", "El codigo, DNI o correo electronico ya existe"));
                }
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (!estudiantes.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        estudiantes.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
