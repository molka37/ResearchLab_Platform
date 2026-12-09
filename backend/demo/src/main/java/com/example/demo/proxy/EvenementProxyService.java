package com.example.demo.proxy;

import com.example.demo.bean.EvenementBean;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "evenement-service", fallback = EvenementProxyFallback.class)
public interface EvenementProxyService {

    @GetMapping("/evenements/{id}")
    EvenementBean findEvenementById(@PathVariable("id") Long id);
}