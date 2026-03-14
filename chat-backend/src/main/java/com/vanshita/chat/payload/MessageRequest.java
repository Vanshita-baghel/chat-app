package com.vanshita.chat.payload;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;

@Data
public class MessageRequest {
    
    private String content;

    private String sender;

    private String roomId;


}
