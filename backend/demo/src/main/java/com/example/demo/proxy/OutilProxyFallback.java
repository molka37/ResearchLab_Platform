package com.example.demo.proxy;

import com.example.demo.bean.OutilBean;
import org.springframework.stereotype.Component;

@Component
public class OutilProxyFallback implements OutilProxyService {

    @Override
    public OutilBean findOutilById(Long id) {
        return null;
    }
}