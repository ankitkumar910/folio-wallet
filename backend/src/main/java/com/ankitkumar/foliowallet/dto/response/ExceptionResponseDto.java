package com.ankitkumar.foliowallet.dto.response;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.List;

@Builder
@Getter
public class ExceptionResponseDto {
    private  final LocalDateTime createdAt = LocalDateTime.now();
    private List<String> messages;
    private String path;

}
