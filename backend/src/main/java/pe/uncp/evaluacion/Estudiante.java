package pe.uncp.evaluacion;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "estudiantes")
public class Estudiante {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String codigo;

    @Column(nullable = false, unique = true, length = 8)
    private String dni;

    @Column(nullable = false, length = 100)
    private String nombres;

    @Column(nullable = false, length = 100)
    private String apellidos;

    @Column(nullable = false, unique = true, length = 150)
    private String correoElectronico;

    @Column(nullable = false, length = 100)
    private String carreraProfesional;

    protected Estudiante() {}

    public Estudiante(
        String codigo,
        String dni,
        String nombres,
        String apellidos,
        String correoElectronico,
        String carreraProfesional
    ) {
        this.codigo = codigo;
        this.dni = dni;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.correoElectronico = correoElectronico;
        this.carreraProfesional = carreraProfesional;
    }

    public Long getId() { return id; }
    public String getCodigo() { return codigo; }
    public String getDni() { return dni; }
    public String getNombres() { return nombres; }
    public String getApellidos() { return apellidos; }
    public String getCorreoElectronico() { return correoElectronico; }
    public String getCarreraProfesional() { return carreraProfesional; }

    public void actualizar(
        String codigo,
        String dni,
        String nombres,
        String apellidos,
        String correoElectronico,
        String carreraProfesional
    ) {
        this.codigo = codigo;
        this.dni = dni;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.correoElectronico = correoElectronico;
        this.carreraProfesional = carreraProfesional;
    }
}
