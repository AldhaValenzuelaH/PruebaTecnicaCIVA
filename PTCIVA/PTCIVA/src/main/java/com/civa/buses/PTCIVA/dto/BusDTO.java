package com.civa.buses.PTCIVA.dto;

import java.time.OffsetDateTime;

public class BusDTO {
    private Long id;
    private String numeroBus;
    private String placa;
    private OffsetDateTime fechaCreacion;
    private String caracteristicas;
    private String marca;
    private boolean activo;

    public BusDTO() {}

    public BusDTO(Long id, String numeroBus, String placa, OffsetDateTime fechaCreacion,
                  String caracteristicas, String marca, boolean activo) {
        this.id = id;
        this.numeroBus = numeroBus;
        this.placa = placa;
        this.fechaCreacion = fechaCreacion;
        this.caracteristicas = caracteristicas;
        this.marca = marca;
        this.activo = activo;
    }

    // getters y setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNumeroBus() { return numeroBus; }
    public void setNumeroBus(String numeroBus) { this.numeroBus = numeroBus; }
    public String getPlaca() { return placa; }
    public void setPlaca(String placa) { this.placa = placa; }
    public OffsetDateTime getFechaCreacion() { return fechaCreacion; }
    public void setFechaCreacion(OffsetDateTime fechaCreacion) { this.fechaCreacion = fechaCreacion; }
    public String getCaracteristicas() { return caracteristicas; }
    public void setCaracteristicas(String caracteristicas) { this.caracteristicas = caracteristicas; }
    public String getMarca() { return marca; }
    public void setMarca(String marca) { this.marca = marca; }
    public boolean isActivo() { return activo; }
    public void setActivo(boolean activo) { this.activo = activo; }
}
