package com.example.demo.proxy;

import com.example.demo.bean.PublicationBean;
import org.springframework.stereotype.Component;

@Component
public class PublicationProxyFallback implements PublicationProxyService {

    @Override
    public PublicationBean findPublicationById(Long id) {
        return null;
    }
}