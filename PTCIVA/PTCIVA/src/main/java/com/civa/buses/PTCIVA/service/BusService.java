package com.civa.buses.PTCIVA.service;


import com.civa.buses.PTCIVA.dto.BusDTO;
import com.civa.buses.PTCIVA.model.Bus;
import com.civa.buses.PTCIVA.repository.BusRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class BusService {
    private final BusRepository busRepository;

    public BusService(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    public List<BusDTO> findAll() {
        return busRepository.findAll().stream().map(this::toDto).collect(Collectors.toList());
    }

    public Page<BusDTO> findAll(Pageable pageable) {
        return busRepository.findAll(pageable).map(this::toDto);
    }

    public Optional<BusDTO> findById(Long id) {
        return busRepository.findById(id).map(this::toDto);
    }

    private BusDTO toDto(Bus b) {
        return new BusDTO(
                b.getId(),
                b.getNumeroBus(),
                b.getPlaca(),
                b.getFechaCreacion(),
                b.getCaracteristicas(),
                b.getMarca() != null ? b.getMarca().getNombre() : null,
                b.isActivo()
        );
    }
}
