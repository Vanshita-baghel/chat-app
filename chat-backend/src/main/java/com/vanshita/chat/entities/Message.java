package com.vanshita.chat.entities;

import java.time.LocalDateTime;

import org.springframework.cglib.core.Local;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class Message {
    
    private String sender;
    private String content;
    private LocalDateTime timeStamp;

    public Message(String sender, String content){
        this.sender= sender;
        this.content=content;
        this.timeStamp= LocalDateTime.now();
    }
}
