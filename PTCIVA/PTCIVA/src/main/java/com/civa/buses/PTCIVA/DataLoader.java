package com.civa.buses.PTCIVA;


import com.civa.buses.PTCIVA.model.Bus;
import com.civa.buses.PTCIVA.model.Marca;
import com.civa.buses.PTCIVA.repository.BusRepository;
import com.civa.buses.PTCIVA.repository.MarcaRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner{
    private final MarcaRepository marcaRepo;
    private final BusRepository busRepo;

    public DataLoader(MarcaRepository marcaRepo, BusRepository busRepo) {
        this.marcaRepo = marcaRepo;
        this.busRepo = busRepo;
    }

    @Override
    public void run(String... args) throws Exception {
        if (marcaRepo.count() == 0) {
            Marca volvo = marcaRepo.save(new Marca(null, "Volvo"));
            Marca scania = marcaRepo.save(new Marca(null, "Scania"));
            Marca fiat = marcaRepo.save(new Marca(null, "Fiat"));

            Bus b1 = new Bus();
            b1.setNumeroBus("BUS-001");
            b1.setPlaca("ABC-123");
            b1.setCaracteristicas("50 asientos, A/C");
            b1.setMarca(volvo);
            b1.setActivo(true);
            busRepo.save(b1);

            Bus b2 = new Bus();
            b2.setNumeroBus("BUS-002");
            b2.setPlaca("XYZ-987");
            b2.setCaracteristicas("40 asientos, sin A/C");
            b2.setMarca(scania);
            b2.setActivo(false);
            busRepo.save(b2);

            Bus b3 = new Bus();
            b3.setNumeroBus("BUS-003");
            b3.setPlaca("LMN-555");
            b3.setCaracteristicas("30 asientos, ruta corta");
            b3.setMarca(fiat);
            b3.setActivo(true);
            busRepo.save(b3);
        }
    }
}
