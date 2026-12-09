package com.example.demo.proxy;

import com.example.demo.bean.PublicationBean;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "publication-service", fallback = PublicationProxyFallback.class)
public interface PublicationProxyService {

    @GetMapping("/publications/{id}")
    PublicationBean findPublicationById(@PathVariable("id") Long id);
}