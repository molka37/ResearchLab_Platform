package com.example.demo.proxy;

import com.example.demo.bean.OutilBean;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "outil-service", fallback = OutilProxyFallback.class)
public interface OutilProxyService {

    @GetMapping("/outils/{id}")
    OutilBean findOutilById(@PathVariable("id") Long id);
}