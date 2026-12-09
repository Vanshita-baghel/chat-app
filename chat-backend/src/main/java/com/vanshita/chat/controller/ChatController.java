package com.vanshita.chat.controller;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;
// import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.vanshita.chat.entities.Message;
import com.vanshita.chat.entities.Room;
import com.vanshita.chat.payload.MessageRequest;
import com.vanshita.chat.repository.RoomRepository;

@Controller
// @CrossOrigin("http://localhost:5173")
public class ChatController {

    private final RoomRepository roomRepository;

    ChatController(RoomRepository roomRepository) {
        this.roomRepository = roomRepository;
    }

    @MessageMapping("/sendMessage/{roomId}")   //   /pp/sendMessage/roomId
    @SendTo("/topic/room/{roomId}")    //subscribe
    public Message sendMessage(@DestinationVariable String roomId ,@RequestBody MessageRequest request)
    {
        Room room= roomRepository.findByRoomId(request.getRoomId());

        Message message= new Message();
        message.setContent(request.getContent());
        message.setSender(request.getSender());
        message.setTimeStamp(LocalDateTime.now());

        if(room!=null){
            room.getMessages().add(message);
            roomRepository.save(room);
        }
        else{
            throw new RuntimeException("room not found");
        }

        return message;

    }

    
}
