package pe.uncp.evaluacion;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.Map;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
public class AuthController {
    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public AuthController(UsuarioRepository usuarios, PasswordEncoder encoder, JwtService jwtService) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    public record Credenciales(
        @NotBlank @Pattern(regexp = "[a-zA-Z0-9_.-]{3,50}") String username,
        @NotBlank @Size(min = 8, max = 72) String password
    ) {}

    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> registrar(@Valid @RequestBody Credenciales datos) {
        if (datos.password().getBytes(StandardCharsets.UTF_8).length > 72) {
            return ResponseEntity.badRequest().body(Map.of("mensaje", "La clave supera los 72 bytes"));
        }
        String nombre = datos.username().toLowerCase(Locale.ROOT);
        try {
            usuarios.saveAndFlush(new Usuario(nombre, encoder.encode(datos.password())));
        } catch (DataIntegrityViolationException ex) {
            if (usuarios.findByUsername(nombre).isEmpty()) throw ex;
            return ResponseEntity.status(409).body(Map.of("mensaje", "El usuario ya existe"));
        }
        return ResponseEntity.status(201).body(Map.of("mensaje", "Usuario registrado"));
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> iniciarSesion(@Valid @RequestBody Credenciales datos) {
        String nombre = datos.username().toLowerCase(Locale.ROOT);
        var usuario = usuarios.findByUsername(nombre).orElse(null);

        if (usuario == null || !encoder.matches(datos.password(), usuario.getPasswordHash())) {
            return ResponseEntity.status(401).body(Map.of("mensaje", "Credenciales invalidas"));
        }

        return ResponseEntity.ok(Map.of(
            "mensaje", "Autenticacion correcta",
            "token", jwtService.generarToken(nombre)
        ));
    }
}
