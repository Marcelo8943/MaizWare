import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  ListRenderItem,
  Platform,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ChatBubble, ChatMessage } from '@/components/features/chat/ChatBubble';
import { ChatInputBar } from '@/components/features/chat/ChatInputBar';
import { BackButton } from '@/components/ui/BackButton';
import { palette } from '@/constants/Colors';
import { useAuth } from '@/context/AuthContext';
import { AiConversationDto, aiChatService } from '@/services/aiChatService';

const fontFamily = {
  medium: 'PlusJakartaSans_500Medium',
  bold: 'PlusJakartaSans_700Bold',
};

function formatTime(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(value));
}

function mapConversationMessages(conversation: AiConversationDto): ChatMessage[] {
  return conversation.messages.map((message) => ({
    id: String(message.aiMessageId),
    sender: message.senderType === 'Usuario' ? 'user' : 'assistant',
    text: message.messageText,
    time: formatTime(message.sentAt),
  }));
}

export default function ChatScreen() {
  const listRef = useRef<FlatList<ChatMessage>>(null);
  const { width } = useWindowDimensions();
  const { currentUserId } = useAuth();
  const activeUserId = currentUserId ?? 1;
  const [inputValue, setInputValue] = useState('');
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [fontsLoaded] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    ...Ionicons.font,
    ...MaterialCommunityIcons.font,
  });

  useEffect(() => {
    const timeout = setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 80);

    return () => clearTimeout(timeout);
  }, [messages]);

  useEffect(() => {
    let isMounted = true;

    async function loadConversation() {
      try {
        setIsLoading(true);
        setErrorMessage('');
        const conversations = await aiChatService.getUserConversations(activeUserId);
        const currentConversation =
          conversations[0] ??
          (await aiChatService.createConversation({
            userId: activeUserId,
            title: 'Asistente de Bienestar',
          }));

        if (isMounted) {
          setConversationId(currentConversation.aiConversationId);
          setMessages(mapConversationMessages(currentConversation));
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(
            error instanceof Error ? error.message : 'No se pudo cargar el chat.',
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadConversation();

    return () => {
      isMounted = false;
    };
  }, [activeUserId]);

  if (!fontsLoaded) {
    return null;
  }

  const contentWidth = Math.min(width, 390);

  const handleSend = async () => {
    const text = inputValue.trim();

    if (!text || isSending) {
      return;
    }

    try {
      setIsSending(true);
      setErrorMessage('');
      setInputValue('');

      let activeConversationId = conversationId;

      if (!activeConversationId) {
        const createdConversation = await aiChatService.createConversation({
          userId: activeUserId,
          title: 'Asistente de Bienestar',
        });
        activeConversationId = createdConversation.aiConversationId;
        setConversationId(activeConversationId);
      }

      const updatedConversation = await aiChatService.addMessage(activeConversationId, {
        messageText: text,
        autoReply: true,
      });

      setMessages(mapConversationMessages(updatedConversation));
    } catch (error) {
      setInputValue(text);
      setErrorMessage(
        error instanceof Error ? error.message : 'No se pudo enviar el mensaje.',
      );
    } finally {
      setIsSending(false);
    }
  };

  const renderItem: ListRenderItem<ChatMessage> = ({ item }) => (
    <ChatBubble message={item} />
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.screen, { maxWidth: contentWidth }]}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardView}
        >
          <View style={styles.header}>
            <BackButton replaceTo="/home" style={styles.backButton} />
            <Text style={styles.title}>Asistente de Bienestar</Text>
            <View style={styles.headerSpacer} />
          </View>

          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.messagesContent}
            ItemSeparatorComponent={() => <View style={styles.messageGap} />}
            ListHeaderComponent={
              <>
                <Text style={styles.todayPill}>Hoy</Text>
                {isLoading ? (
                  <View style={styles.statusRow}>
                    <ActivityIndicator color={palette.title} />
                    <Text style={styles.statusText}>Cargando conversacion...</Text>
                  </View>
                ) : null}
                {errorMessage ? (
                  <View style={styles.statusRow}>
                    <Text style={styles.statusText}>{errorMessage}</Text>
                  </View>
                ) : null}
              </>
            }
            showsVerticalScrollIndicator={false}
            onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          />

          <ChatInputBar
            value={inputValue}
            onChangeText={setInputValue}
            onSubmitEditing={handleSend}
            onSend={handleSend}
            returnKeyType="send"
            editable={!isSending}
          />
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: palette.white,
  },
  screen: {
    width: '100%',
    flex: 1,
    backgroundColor: palette.white,
  },
  keyboardView: {
    flex: 1,
    backgroundColor: palette.white,
  },
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(3, 4, 94, 0.08)',
    backgroundColor: palette.white,
    paddingHorizontal: 16,
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: palette.white,
    elevation: 0,
    shadowOpacity: 0,
  },
  title: {
    flex: 1,
    color: palette.title,
    fontFamily: fontFamily.bold,
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 38,
    height: 38,
  },
  messagesContent: {
    flexGrow: 1,
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 24,
  },
  todayPill: {
    alignSelf: 'center',
    overflow: 'hidden',
    borderRadius: 14,
    backgroundColor: '#F4F7FB',
    color: palette.inputText,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 22,
    paddingHorizontal: 15,
    paddingVertical: 7,
  },
  messageGap: {
    height: 16,
  },
  statusRow: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  statusText: {
    color: palette.inputText,
    fontFamily: fontFamily.medium,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
  },
});
