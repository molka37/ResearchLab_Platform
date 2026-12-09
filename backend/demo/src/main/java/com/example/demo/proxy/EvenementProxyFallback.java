package com.example.demo.proxy;

import com.example.demo.bean.EvenementBean;
import org.springframework.stereotype.Component;

@Component
public class EvenementProxyFallback implements EvenementProxyService {

    @Override
    public EvenementBean findEvenementById(Long id) {
        return null;
    }
}