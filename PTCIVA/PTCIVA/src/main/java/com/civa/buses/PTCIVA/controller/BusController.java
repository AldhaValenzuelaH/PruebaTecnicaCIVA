package com.civa.buses.PTCIVA.controller;


import com.civa.buses.PTCIVA.dto.BusDTO;
import com.civa.buses.PTCIVA.service.BusService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/bus")
@CrossOrigin(origins = "*")
public class BusController {
    private final BusService busService;

    public BusController(BusService busService) {
        this.busService = busService;
    }

    @GetMapping
    public ResponseEntity<?> listBuses(@RequestParam(name = "page", required = false) Integer page,
                                       @RequestParam(name = "size", required = false) Integer size) {
        if (page != null && size != null) {
            Page<BusDTO> p = busService.findAll(PageRequest.of(page, size));
            Map<String, Object> resp = new HashMap<>();
            resp.put("content", p.getContent());
            resp.put("totalElements", p.getTotalElements());
            resp.put("totalPages", p.getTotalPages());
            resp.put("page", p.getNumber());
            resp.put("size", p.getSize());
            return ResponseEntity.ok(resp);
        } else {
            List<BusDTO> list = busService.findAll();
            return ResponseEntity.ok(list);
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getBus(@PathVariable Long id) {
        return busService.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
