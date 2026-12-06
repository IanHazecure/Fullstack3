package cl.duoc.biblioteca.usuario.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestParam;

import cl.duoc.biblioteca.usuario.dto.LoginRequest;
import cl.duoc.biblioteca.usuario.dto.LoginResponse;
import cl.duoc.biblioteca.usuario.service.AuthService;
import jakarta.validation.Valid;

@Validated
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/recuperar")
    public ResponseEntity<String> recuperar(@RequestParam String email) {
        return ResponseEntity.ok("Se ha enviado un enlace de recuperación a " + email + " (simulación)");
    }
}
