package cl.duoc.libros.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.*;

@Entity
@Table(name = "LIBROS")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Libro {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message = "el título es obligatorio")
    private String titulo;
    @NotBlank(message = "el autor es obligatorio")
    private String autor;
    @NotNull(message = "el año de publicación es obligatorio")
    @PositiveOrZero(message = "el año de publicación debe ser mayor o igual a 0")
    private Integer anioPublicacion;
    private String genero;
}
