
package tn.enis.gatewayservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableDiscoveryClient
public class GatewayServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(
                GatewayServiceApplication.class, args
        );
    }

    // ROUTAGE STATIQUE
    @Bean
    public RouteLocator routeLocator(RouteLocatorBuilder builder) {

        return builder.routes()

                .route("membre-static", r -> r
                        .path("/membres", "/membres/**")
                        .uri("lb://MEMBRE-SERVICE"))

                .route("publication-static", r -> r
                        .path("/publications", "/publications/**")
                        .uri("lb://PUBLICATION-SERVICE"))

                .route("outil-static", r -> r
                        .path("/outils", "/outils/**")
                        .uri("lb://OUTIL-SERVICE"))

                .route("evenement-static", r -> r
                        .path("/evenements", "/evenements/**")
                        .uri("lb://EVENEMENT-SERVICE"))

                .build();
    }
}
