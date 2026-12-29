package ma.tp.catalogue;

import java.math.BigDecimal;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class CatalogueApplication {

    public static void main(String[] args) {
        SpringApplication.run(CatalogueApplication.class, args);
    }

    @Bean
    CommandLineRunner initData(ProductRepository repository) {
        return args -> repository.saveAll(List.of(
                new Product("Ordinateur portable", "15 pouces, 16 Go de RAM", new BigDecimal("7499.00"), 12),
                new Product("Souris sans fil", "Bluetooth, rechargeable", new BigDecimal("189.90"), 45),
                new Product("Imprimante laser", "Noir et blanc, recto verso", new BigDecimal("1650.00"), 0)));
    }
}
