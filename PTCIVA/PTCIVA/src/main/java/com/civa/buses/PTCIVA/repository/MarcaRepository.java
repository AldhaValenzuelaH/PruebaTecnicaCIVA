package com.civa.buses.PTCIVA.repository;

import com.civa.buses.PTCIVA.model.Marca;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MarcaRepository extends JpaRepository<Marca, Long> {
    boolean existsByNombre(String nombre);
}
