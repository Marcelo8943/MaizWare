import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette } from '@/constants/Colors';

export type ChatMessage = {
  id: string;
  text: string;
  time: string;
  sender: 'user' | 'assistant';
};

type ChatBubbleProps = {
  message: ChatMessage;
};

const fontFamily = {
  regular: 'PlusJakartaSans_400Regular',
  medium: 'PlusJakartaSans_500Medium',
};

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.sender === 'user';

  return (
    <View style={[styles.row, isUser ? styles.userRow : styles.assistantRow]}>
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble]}>
        <Text style={styles.messageText}>{message.text}</Text>
        <Text style={[styles.timeText, isUser && styles.userTime]}>{message.time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    width: '100%',
    flexDirection: 'row',
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  assistantRow: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '82%',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 10,
  },
  userBubble: {
    borderWidth: 2,
    borderColor: palette.navy,
    backgroundColor: palette.white,
  },
  assistantBubble: {
    backgroundColor: palette.background,
  },
  messageText: {
    color: palette.navy,
    fontFamily: fontFamily.regular,
    fontSize: 15,
    lineHeight: 21,
  },
  timeText: {
    marginTop: 7,
    color: palette.title,
    fontFamily: fontFamily.medium,
    fontSize: 10,
    lineHeight: 14,
  },
  userTime: {
    alignSelf: 'flex-end',
    color: palette.inputText,
  },
});
